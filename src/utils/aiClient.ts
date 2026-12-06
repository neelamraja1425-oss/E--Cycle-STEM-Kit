import { Language, TableDot, TableScanResult } from "../types.ts";

const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

function getLanguageInstruction(language: Language): string {
  if (language === "hi") {
    return "Write all user-facing text in simple, friendly Class-8 level Devanagari Hindi (हिंदी). Spell technical words phonetically in Hindi when natural (e.g., रेसिस्टर, एलईडी, बैटरी).";
  }
  if (language === "hinglish") {
    return "Write all user-facing text in warm, natural Hinglish (Romanized Hindi mixed with simple English electronics words, e.g., 'Yeh 220Ω resistor current ka speed-breaker hai!').";
  }
  return "Write all user-facing text in clear, friendly Indian Class-8 English.";
}

export function stripJsonMarkdownFences(raw: string): string {
  let cleaned = raw.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  return cleaned;
}

async function safeReadJson(response: Response): Promise<Record<string, unknown>> {
  const contentType = response.headers.get("content-type") ?? "";
  const rawText = await response.text();

  if (
    !contentType.toLowerCase().includes("application/json") &&
    rawText.trimStart().startsWith("<")
  ) {
    throw new Error(
      "Server API route is unavailable here. Please paste your AIza... Gemini key or sk-or-... OpenRouter key in the Paste API Key box at the top of Table Scan."
    );
  }

  try {
    return JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw new Error(
      rawText.slice(0, 140) || `Unexpected response (${response.status}).`
    );
  }
}

function extractOpenRouterText(data: Record<string, unknown>): string {
  const payload = data as {
    choices?: Array<{
      message?: {
        content?: string | Array<{ type?: string; text?: string }>;
      };
    }>;
    error?: { message?: string };
  };

  if (payload?.error?.message) {
    throw new Error(payload.error.message);
  }

  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("\n");
  }
  return "";
}

function normalizeTableScanResult(
  parsed: Record<string, unknown>
): TableScanResult {
  const normalizedSafety =
    String(parsed.safety ?? "").toUpperCase() === "UNSAFE"
      ? "UNSAFE"
      : "SAFE";

  const normalizedDots: TableDot[] = Array.isArray(parsed.dots)
    ? parsed.dots.map((dot: Record<string, unknown>) => ({
        label: String(dot.label ?? "1").slice(0, 3),
        color:
          String(dot.color ?? "").toUpperCase() === "#2979FF"
            ? "#2979FF"
            : "#FF1744",
        x: Math.max(20, Math.min(980, Number(dot.x) || 500)),
        y: Math.max(20, Math.min(980, Number(dot.y) || 500)),
      }))
    : [];

  return {
    safety: normalizedSafety,
    part_name: String(parsed.part_name || "Electronic Components"),
    explanation: String(parsed.explanation || ""),
    instructions: Array.isArray(parsed.instructions)
      ? parsed.instructions.map(String)
      : [],
    dots: normalizedDots,
  };
}

export async function runTableScanRequest(params: {
  imageBase64: string;
  mimeType: string;
  language: Language;
  apiKey: string;
}): Promise<TableScanResult> {
  const key = params.apiKey.trim();

  if (!key) {
    throw new Error(
      "Please paste your AIza... Gemini key or sk-or-... OpenRouter key in the Paste API Key box at the top of the Table Scan tab."
    );
  }

  const safeMime =
    params.mimeType && params.mimeType.startsWith("image/")
      ? params.mimeType
      : "image/jpeg";
  const cleanBase64 = params.imageBase64.includes(",")
    ? params.imageBase64.split(",")[1]
    : params.imageBase64;
  const fullDataUrl = `data:${safeMime};base64,${cleanBase64}`;

  const prompt = [
    "You are an Indian Class 8 STEM electronics lab safety & wiring guide helping a student build upcycled e-waste circuits on a 4-Zone Lab Mat.",
    "Inspect the photo carefully and return ONLY pure valid JSON (no markdown, no explanation outside JSON) with this exact structure:",
    "{",
    '  "safety": "SAFE" or "UNSAFE",',
    '  "part_name": "Comma-separated names of visible parts",',
    '  "explanation": "2 short kid-friendly sentences",',
    '  "instructions": ["Step 1...", "Step 2..."],',
    '  "dots": [{"label": "1", "color": "#FF1744", "x": 250, "y": 400}]',
    "}",
    "Rules:",
    "1. SAFETY CHECK: Mark safety as 'UNSAFE' if you see any swollen/bulging/leaking lithium battery, large cylindrical high-voltage AC power capacitor (>50V / power supply cap), AC mains wall plug, exposed mains wire, or burnt/smoking part. Otherwise mark 'SAFE'.",
    `2. LANGUAGE: ${getLanguageInstruction(params.language)}`,
    "3. MULTI-COMPONENT vs SINGLE-BOARD DOT PLACEMENT (CRITICAL):",
    "   - CASE A (Multiple components visible, such as Battery + LED / Resistor / ESP32):",
    "     Place matching numbered color pairs ACROSS the two parts that connect together: put one Red '1' (#FF1744) on the first part's power/positive pin (e.g., Battery + or ESP32 3V3) and one Red '1' (#FF1744) on the second part's matching pin (e.g., Resistor leg or LED Long Leg +); put one Blue '2' (#2979FF) on the first part's negative/ground pin (e.g., Battery - or ESP32 GND) and one Blue '2' (#2979FF) on the second part's negative/return pin (e.g., LED Short Leg -).",
    "     Name the exact pins in 'instructions' (e.g., 'Connect Red 1 (3V3 / +) to Red 1 (LED Long Leg)' and 'Connect Blue 2 (GND / -) to Blue 2 (LED Short Leg)').",
    "   - CASE B (Only a SINGLE board like an ESP32 or microcontroller is scanned alone with no other parts):",
    "     Mark ONLY ONE Red '1' (#FF1744) on its Power pin (3V3 or VIN) and ONLY ONE Blue '2' (#2979FF) on its Ground pin (GND). NEVER place duplicate Red '1' or Blue '2' dots on the same board.",
    "     In 'explanation' and 'instructions', explain clearly in Hinglish where to connect external wires (for example: 'Red 1 (3V3 / VIN) par bahar ka positive (+) wire ya sensor power jodo, aur Blue 2 (GND) par negative (-) ground wire lagao.').",
    "   - CASE C (UNSAFE part): Return dot(s) with label '!' and color '#FF1744' pointing to the hazard and warn not to power it.",
    "4. COORDINATES: All dot coordinates (x, y) must be normalized integers from 0 to 1000 (x=0 left, x=1000 right, y=0 top, y=1000 bottom) pointing accurately at the actual pins, wire tips, or metal legs in the photo.",
  ].join("\n");

  if (key.startsWith("sk-or-")) {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "HTTP-Referer": window.location.origin,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        models: [
          "google/gemma-3-27b-it:free",
          "qwen/qwen2.5-vl-72b-instruct:free",
          "openrouter/free",
        ],
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: fullDataUrl } },
            ],
          },
        ],
      }),
    });

    const data = await safeReadJson(response);
    if (!response.ok) {
      const msg =
        (data as { error?: { message?: string } })?.error?.message ||
        `OpenRouter request failed (${response.status}).`;
      throw new Error(msg);
    }

    const rawText = extractOpenRouterText(data);
    const cleaned = stripJsonMarkdownFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    return normalizeTableScanResult(parsed);
  }

  // Direct Google Gemini REST call for AIza... keys
  const response = await fetch(
    `${GEMINI_ENDPOINT}?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: safeMime,
                  data: cleanBase64,
                },
              },
              { text: prompt },
            ],
          },
        ],
      }),
    }
  );

  const data = await safeReadJson(response);
  if (!response.ok) {
    const msg =
      (data as { error?: { message?: string } })?.error?.message ||
      `Gemini API request failed (${response.status}).`;
    throw new Error(msg);
  }

  const rawText =
    (
      data as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      }
    )?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";

  const parsed = JSON.parse(stripJsonMarkdownFences(rawText)) as Record<
    string,
    unknown
  >;
  return normalizeTableScanResult(parsed);
}

export async function runDoubtHelperRequest(params: {
  question: string;
  language: Language;
  experimentTitle: string;
  stepTitle: string;
  stepInstruction: string;
  apiKey: string;
}): Promise<{ answer: string; voiceText: string }> {
  const key = params.apiKey.trim();

  if (!key) {
    throw new Error(
      "Please paste your AIza... Gemini key or sk-or-... OpenRouter key in the Paste API Key box at the top of the Table Scan tab."
    );
  }

  const voiceInstruction =
    params.language === "en"
      ? "voiceText must be the exact same 2-sentence English answer suitable for en-IN speech synthesis."
      : "voiceText MUST be written purely in clean Devanagari Hindi script (हिंदी देवनागरी), spelling English words phonetically (like रेसिस्टर, स्पीड-ब्रेकर, बैटरी, एलईडी, ब्रेडबोर्ड, मोटर) so an Indian hi-IN voice reads it naturally with zero robotic English accent.";

  const prompt = [
    "You are a warm, encouraging Indian Class 8 Science & E-Waste STEM teacher.",
    `Student's active experiment: ${params.experimentTitle || "Basic Circuit Lab"}`,
    `Current step: ${params.stepTitle || "Building Circuit"} — ${params.stepInstruction || ""}`,
    `Student's doubt: "${params.question.trim()}"`,
    `Language requirement for 'answer': ${getLanguageInstruction(params.language)}`,
    "Give an answer that is STRICTLY 2 short sentences using a relatable everyday Indian analogy (like traffic speed-breaker for resistor, water tank/pipe for battery/wire, or cricket/fan switch).",
    `Language requirement for 'voiceText': ${voiceInstruction}`,
    'Return ONLY pure valid JSON (no markdown fences) with exact keys: {"answer": "...", "voiceText": "..."}',
  ].join("\n");

  if (key.startsWith("sk-or-")) {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "HTTP-Referer": window.location.origin,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await safeReadJson(response);
    if (!response.ok) {
      const msg =
        (data as { error?: { message?: string } })?.error?.message ||
        `OpenRouter request failed (${response.status}).`;
      throw new Error(msg);
    }

    const rawText = extractOpenRouterText(data);
    try {
      const parsed = JSON.parse(stripJsonMarkdownFences(rawText)) as {
        answer?: string;
        voiceText?: string;
      };
      return {
        answer: String(parsed.answer || rawText).trim(),
        voiceText: String(parsed.voiceText || parsed.answer || rawText).trim(),
      };
    } catch {
      const plain = rawText.replace(/```[\s\S]*?```/g, "").trim();
      return { answer: plain, voiceText: plain };
    }
  }

  // Direct Google Gemini REST call for AIza... keys
  const response = await fetch(
    `${GEMINI_ENDPOINT}?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await safeReadJson(response);
  if (!response.ok) {
    const msg =
      (data as { error?: { message?: string } })?.error?.message ||
      `Gemini API request failed (${response.status}).`;
    throw new Error(msg);
  }

  const rawText =
    (
      data as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      }
    )?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";

  try {
    const parsed = JSON.parse(stripJsonMarkdownFences(rawText)) as {
      answer?: string;
      voiceText?: string;
    };
    return {
      answer: String(parsed.answer || rawText).trim(),
      voiceText: String(parsed.voiceText || parsed.answer || rawText).trim(),
    };
  } catch {
    const plain = rawText.replace(/```[\s\S]*?```/g, "").trim();
    return { answer: plain, voiceText: plain };
  }
}
