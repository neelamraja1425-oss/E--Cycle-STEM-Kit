import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  ShieldAlert,
  Square,
  Volume2,
} from "lucide-react";
import { UI_COPY } from "../data/translations.ts";
import { Language, TableDot, TableScanResult } from "../types.ts";
import { runTableScanRequest } from "../utils/aiClient.ts";
import { speakText, stopSpeech } from "../utils/speech.ts";

interface TableScanTabProps {
  language: Language;
  apiKey: string;
  onChangeApiKey: (nextKey: string) => void;
}

const SAMPLE_IMAGE_URL = "/src/assets/images/sample_table_parts_1796452571826.jpg";

export const TableScanTab: React.FC<TableScanTabProps> = ({
  language,
  apiKey,
  onChangeApiKey,
}) => {
  const copy = UI_COPY[language].scan;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  const [hasImage, setHasImage] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<TableScanResult | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const drawCanvasWithDots = (img: HTMLImageElement, dots: TableDot[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maxDim = 1400;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const targetW = Math.max(320, Math.round(img.naturalWidth * scale));
    const targetH = Math.max(240, Math.round(img.naturalHeight * scale));

    canvas.width = targetW;
    canvas.height = targetH;

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    if (dots.length === 0) return;

    // Draw dashed connecting lines between matching color pairs
    const groups: Record<string, { x: number; y: number }[]> = {};
    dots.forEach((dot) => {
      const px = (dot.x / 1000) * targetW;
      const py = (dot.y / 1000) * targetH;
      const key = `${dot.color}_${dot.label}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push({ x: px, y: py });
    });

    Object.entries(groups).forEach(([key, pts]) => {
      if (pts.length >= 2) {
        const color = key.startsWith("#2979FF") ? "#2979FF" : "#FF1744";
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(3, Math.round(targetW * 0.005));
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }
    });

    // Dynamic pinout radius scaled for high-res phone photos
    const radius = Math.max(18, Math.round(canvas.width * 0.035));

    dots.forEach((dot) => {
      const px = (dot.x / 1000) * targetW;
      const py = (dot.y / 1000) * targetH;

      // White outer ring for contrast against any desk/wire color
      ctx.beginPath();
      ctx.arc(px, py, radius + 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fill();

      // Main dot circle
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fillStyle = dot.color;
      ctx.fill();

      // Label text inside circle
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `800 ${Math.round(radius * 1.05)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(dot.label, px, py + 1);
    });
  };

  const analyzeDataUrl = async (dataUrl: string, mimeType: string) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    setScanResult(null);

    try {
      const result = await runTableScanRequest({
        imageBase64: dataUrl,
        mimeType,
        language,
        apiKey,
      });
      setScanResult(result);

      if (loadedImageRef.current) {
        drawCanvasWithDots(loadedImageRef.current, result.dots);
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error && err.message ? err.message : copy.errorFallback
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadImageAndScan = (src: string, mimeType: string) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      loadedImageRef.current = img;
      setHasImage(true);
      drawCanvasWithDots(img, []);

      // Export resized JPEG base64 from canvas for crisp, fast API upload
      const canvas = canvasRef.current;
      const uploadDataUrl = canvas
        ? canvas.toDataURL("image/jpeg", 0.88)
        : src;
      analyzeDataUrl(uploadDataUrl, canvas ? "image/jpeg" : mimeType);
    };
    img.onerror = () => {
      setErrorMsg(copy.errorFallback);
    };
    img.src = src;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        loadImageAndScan(reader.result, file.type || "image/jpeg");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleTrySample = () => {
    loadImageAndScan(SAMPLE_IMAGE_URL, "image/jpeg");
  };

  const handleListenResult = () => {
    if (!scanResult) return;
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }

    const spokenText = `${scanResult.safety === "UNSAFE" ? copy.safetyUnsafe : copy.safetySafe}. ${scanResult.explanation} ${scanResult.instructions.join(". ")}`;
    // Note: if Hinglish, speakText uses hi-IN; when Gemini returns Hinglish/Hindi explanation, hi-IN handles Hindi naturally.
    speakText(
      spokenText,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const trimmedKey = apiKey.trim();
  const keyStatusText = trimmedKey.startsWith("sk-or-")
    ? copy.apiKeyStatusOpenRouter
    : trimmedKey
    ? copy.apiKeyStatusGemini
    : copy.apiKeyStatusEmpty;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">{copy.title}</h2>
          <p className="text-sm text-slate-600 mt-0.5">{copy.subtitle}</p>
        </div>

        {/* Paste API Key Input Box */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="paste-api-key-input"
              className="text-xs font-bold text-slate-700 flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{copy.apiKeyLabel}</span>
            </label>
            <span
              className={`text-xs font-semibold ${
                trimmedKey ? "text-emerald-700" : "text-slate-500"
              }`}
            >
              {keyStatusText}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                id="paste-api-key-input"
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => onChangeApiKey(e.target.value)}
                placeholder={copy.apiKeyPlaceholder}
                autoComplete="off"
                spellCheck={false}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 pl-3.5 pr-11 py-2 font-mono text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? "Hide API key" : "Show API key"}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
              >
                {showKey ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {trimmedKey && (
              <button
                type="button"
                onClick={() => onChangeApiKey("")}
                className="min-h-[44px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-700 shrink-0 cursor-pointer"
              >
                {copy.apiKeyClear}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left/Top: Responsive Canvas + Capture Actions */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[50px] px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Camera className="w-5 h-5 shrink-0" />
              <span>{copy.snapButton}</span>
            </button>

            <button
              type="button"
              disabled={isAnalyzing}
              onClick={handleTrySample}
              className="min-h-[50px] px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-60 border border-slate-300 text-slate-800 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ImageIcon className="w-5 h-5 shrink-0" />
              <span>{copy.sampleButton}</span>
            </button>
          </div>

          {/* Responsive HTML5 Canvas Container */}
          <div className="relative w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 min-h-[240px] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              style={{ maxWidth: "100%", height: "auto" }}
              className={hasImage ? "block w-full h-auto" : "hidden"}
            />

            {!hasImage && (
              <div className="p-8 text-center max-w-sm space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  {copy.emptyPrompt}
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-900/55 backdrop-blur-xs flex flex-col items-center justify-center gap-3 text-white p-4">
                <Loader2 className="w-9 h-9 animate-spin" />
                <span className="text-sm font-bold text-center">
                  {copy.analyzing}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right/Bottom: Safety Verdict & Paired Wiring Instructions */}
        <div className="lg:col-span-5 space-y-4">
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-300 rounded-2xl p-4 text-rose-900 text-sm font-medium flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {scanResult && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
              {/* Safety Banner */}
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${
                  scanResult.safety === "UNSAFE"
                    ? "bg-rose-50 border-rose-300 text-rose-900"
                    : "bg-emerald-50 border-emerald-300 text-emerald-900"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  {scanResult.safety === "UNSAFE" ? (
                    <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  <span>
                    {scanResult.safety === "UNSAFE"
                      ? copy.safetyUnsafe
                      : copy.safetySafe}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleListenResult}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white border border-black/10 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{copy.listenResult}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Identified Parts */}
              <div>
                <div className="text-xs font-bold text-slate-500">
                  {copy.partsDetected}
                </div>
                <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {scanResult.part_name}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mt-1.5">
                  {scanResult.explanation}
                </p>
              </div>

              {/* Paired Color-Dot Steps */}
              {scanResult.instructions.length > 0 && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="text-xs font-bold text-slate-500">
                    {copy.connectionSteps}
                  </div>
                  <ol className="space-y-2">
                    {scanResult.instructions.map((stepText, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200"
                      >
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{stepText}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {!scanResult && !errorMsg && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="text-sm font-bold text-slate-900">
                Color-Dot Guide Legend
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-7 h-7 rounded-full bg-[#FF1744] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <span>Connect Red Dot 1 to Red Dot 1 (Positive / Signal path)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-7 h-7 rounded-full bg-[#2979FF] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <span>Connect Blue Dot 2 to Blue Dot 2 (Negative / Ground return)</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
