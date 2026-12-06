import React, { useEffect, useState } from "react";
import { AlertTriangle, Power, Volume2, Square, Zap } from "lucide-react";
import { UI_COPY } from "../data/translations.ts";
import { Language } from "../types.ts";
import { speakText, stopSpeech } from "../utils/speech.ts";

interface TryOnScreenTabProps {
  language: Language;
}

const RESISTOR_STOPS = [
  {
    index: 0,
    ohms: 0,
    label: "0 Ω",
    bands: [] as string[],
    currentLabel: "OVERLOAD!",
    flowDuration: "0.35s",
  },
  {
    index: 1,
    ohms: 220,
    label: "220 Ω",
    bands: ["#DC2626", "#DC2626", "#78350F", "#D97706"],
    currentLabel: "~31 mA",
    flowDuration: "0.8s",
  },
  {
    index: 2,
    ohms: 1000,
    label: "1 kΩ",
    bands: ["#78350F", "#0F172A", "#DC2626", "#D97706"],
    currentLabel: "~7 mA",
    flowDuration: "1.6s",
  },
  {
    index: 3,
    ohms: 10000,
    label: "10 kΩ",
    bands: ["#78350F", "#0F172A", "#F97316", "#D97706"],
    currentLabel: "~0.7 mA",
    flowDuration: "3.2s",
  },
];

export const TryOnScreenTab: React.FC<TryOnScreenTabProps> = ({ language }) => {
  const copy = UI_COPY[language].screen;

  const [isSwitchOn, setIsSwitchOn] = useState(true);
  const [resistorIdx, setResistorIdx] = useState(1); // Default safe 220Ω
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stop = RESISTOR_STOPS[resistorIdx];
  const isFused = isSwitchOn && stop.ohms === 0;

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const getStateFeedback = () => {
    if (!isSwitchOn) {
      return {
        tone: "neutral" as const,
        title: copy.states.offTitle,
        desc: copy.states.offDesc,
        voice: copy.voiceSummary.off,
      };
    }
    if (stop.ohms === 0) {
      return {
        tone: "danger" as const,
        title: copy.states.fusedTitle,
        desc: copy.states.fusedDesc,
        voice: copy.voiceSummary.fused,
      };
    }
    if (stop.ohms === 220) {
      return {
        tone: "bright" as const,
        title: copy.states.brightTitle,
        desc: copy.states.brightDesc,
        voice: copy.voiceSummary.bright,
      };
    }
    if (stop.ohms === 1000) {
      return {
        tone: "medium" as const,
        title: copy.states.mediumTitle,
        desc: copy.states.mediumDesc,
        voice: copy.voiceSummary.medium,
      };
    }
    return {
      tone: "dim" as const,
      title: copy.states.dimTitle,
      desc: copy.states.dimDesc,
      voice: copy.voiceSummary.dim,
    };
  };

  const feedback = getStateFeedback();

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    speakText(
      feedback.voice,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  // LED brightness visuals
  const ledGlowOpacity = !isSwitchOn
    ? 0
    : stop.ohms === 0
    ? 0
    : stop.ohms === 220
    ? 0.92
    : stop.ohms === 1000
    ? 0.48
    : 0.18;

  const ledBodyColor = !isSwitchOn
    ? "#FCA5A5"
    : isFused
    ? "#334155"
    : stop.ohms === 220
    ? "#FF1744"
    : stop.ohms === 1000
    ? "#EF4444"
    : "#F87171";

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
        <h2 className="text-xl font-extrabold text-slate-900">{copy.title}</h2>
        <p className="text-sm text-slate-600 mt-0.5">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Interactive 2D Visual Circuit Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="relative rounded-xl bg-slate-900 p-3 sm:p-4 overflow-hidden">
            {/* Fused Banner inside canvas */}
            {isFused && (
              <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-rose-600 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{copy.states.fusedTitle}</span>
              </div>
            )}

            <svg
              viewBox="0 0 640 380"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive 2D LED and Resistor Circuit"
            >
              <defs>
                <radialGradient id="ledHalo" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="#FF5252"
                    stopOpacity={ledGlowOpacity}
                  />
                  <stop
                    offset="55%"
                    stopColor="#FF1744"
                    stopOpacity={ledGlowOpacity * 0.45}
                  />
                  <stop offset="100%" stopColor="#FF1744" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle circuit board grid */}
              <rect
                x="12"
                y="12"
                width="616"
                height="356"
                rx="14"
                fill="#0F172A"
                stroke="#1E293B"
                strokeWidth="2"
              />

              {/* Main Circuit Wires */}
              {/* Top wire from Battery (+) through Switch to Resistor */}
              <path
                d="M 110 135 L 110 74 L 185 74"
                fill="none"
                stroke="#EF4444"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 255 74 L 305 74"
                fill="none"
                stroke={isSwitchOn ? "#EF4444" : "#475569"}
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Resistor to LED Anode */}
              <path
                d="M 435 74 L 520 74 L 520 145"
                fill="none"
                stroke={isSwitchOn ? "#F59E0B" : "#475569"}
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* LED Cathode back to Battery (-) */}
              <path
                d="M 520 235 L 520 315 L 110 315 L 110 265"
                fill="none"
                stroke={isSwitchOn ? "#38BDF8" : "#475569"}
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Animated Current Flow Overlay when Switch ON and not fused */}
              {isSwitchOn && !isFused && (
                <path
                  d="M 110 135 L 110 74 L 520 74 L 520 315 L 110 315 L 110 265"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="circuit-flow"
                  style={
                    {
                      "--flow-duration": stop.flowDuration,
                    } as React.CSSProperties
                  }
                />
              )}

              {/* 9V Battery */}
              <g transform="translate(65, 135)">
                <rect
                  x="0"
                  y="14"
                  width="90"
                  height="116"
                  rx="10"
                  fill="#1E293B"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                <rect x="0" y="14" width="90" height="36" rx="8" fill="#D97706" />
                <text
                  x="45"
                  y="38"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  9V
                </text>
                <text
                  x="45"
                  y="85"
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="12"
                  fontWeight="700"
                >
                  BATTERY
                </text>
                <rect x="30" y="0" width="30" height="14" rx="4" fill="#EF4444" />
                <text x="64" y="10" fill="#EF4444" fontSize="14" fontWeight="800">
                  +
                </text>
                <text x="64" y="124" fill="#38BDF8" fontSize="16" fontWeight="800">
                  -
                </text>
              </g>

              {/* Clickable Battery Switch inside SVG */}
              <g
                onClick={() => setIsSwitchOn((v) => !v)}
                className="cursor-pointer"
              >
                <rect
                  x="175"
                  y="40"
                  width="92"
                  height="64"
                  rx="12"
                  fill="transparent"
                />
                <circle cx="185" cy="74" r="7" fill="#F8FAFC" />
                <circle cx="255" cy="74" r="7" fill="#F8FAFC" />
                <line
                  x1="185"
                  y1="74"
                  x2={isSwitchOn ? 255 : 242}
                  y2={isSwitchOn ? 74 : 44}
                  stroke={isSwitchOn ? "#22C55E" : "#94A3B8"}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text
                  x="220"
                  y="112"
                  textAnchor="middle"
                  fill={isSwitchOn ? "#4ADE80" : "#94A3B8"}
                  fontSize="12"
                  fontWeight="700"
                >
                  {isSwitchOn ? "SWITCH: ON" : "SWITCH: OFF"}
                </text>
              </g>

              {/* Speed-Breaker Resistor */}
              <g transform="translate(305, 48)">
                <line
                  x1="0"
                  y1="26"
                  x2="130"
                  y2="26"
                  stroke="#94A3B8"
                  strokeWidth="5"
                />
                {stop.ohms === 0 ? (
                  <g>
                    <line
                      x1="20"
                      y1="26"
                      x2="110"
                      y2="26"
                      stroke="#EF4444"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <text
                      x="65"
                      y="64"
                      textAnchor="middle"
                      fill="#FCA5A5"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      0 Ω ({copy.noSpeedBreaker})
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x="26"
                      y="10"
                      width="78"
                      height="32"
                      rx="12"
                      fill="#FDE68A"
                      stroke="#B45309"
                      strokeWidth="2"
                    />
                    {stop.bands.map((color, idx) => (
                      <rect
                        key={idx}
                        x={38 + idx * 16}
                        y="10"
                        width="8"
                        height="32"
                        fill={color}
                      />
                    ))}
                    <text
                      x="65"
                      y="64"
                      textAnchor="middle"
                      fill="#FDE68A"
                      fontSize="13"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {stop.label}
                    </text>
                  </g>
                )}
              </g>

              {/* Glowing or Fused LED Bulb */}
              <g transform="translate(460, 118)">
                {ledGlowOpacity > 0 && (
                  <circle cx="60" cy="60" r="78" fill="url(#ledHalo)" />
                )}

                {/* Legs */}
                <line
                  x1="50"
                  y1="95"
                  x2="50"
                  y2="118"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                />
                <line
                  x1="70"
                  y1="95"
                  x2="70"
                  y2="118"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                />

                {/* Dome */}
                <path
                  d="M 36 86 L 36 52 A 24 24 0 0 1 84 52 L 84 86 Z"
                  fill={ledBodyColor}
                  stroke={isFused ? "#94A3B8" : "#FFFFFF"}
                  strokeOpacity={isFused ? 0.6 : 0.35}
                  strokeWidth="2"
                />
                <rect
                  x="30"
                  y="86"
                  width="60"
                  height="10"
                  rx="4"
                  fill={isFused ? "#475569" : "#DC2626"}
                />

                {/* Cracked & Smoke indicator when Fused */}
                {isFused && (
                  <g>
                    <path
                      d="M 52 38 L 62 54 L 54 62 L 66 76"
                      fill="none"
                      stroke="#FDE047"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 48 16 Q 40 4, 52 -4 M 72 18 Q 82 6, 70 -2"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                <text
                  x="60"
                  y="144"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isSwitchOn ? stop.currentLabel : "0 mA"}
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Control & Concept Deck */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-5">
            {/* Clickable Battery Switch (ON/OFF) */}
            <div>
              <span className="block text-xs font-bold text-slate-500 mb-2">
                {copy.switchLabel}
              </span>
              <button
                type="button"
                onClick={() => setIsSwitchOn((v) => !v)}
                className={`w-full min-h-[52px] px-4 py-3 rounded-xl font-extrabold text-base flex items-center justify-between transition-all cursor-pointer ${
                  isSwitchOn
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                    : "bg-slate-200 hover:bg-slate-300 text-slate-800"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Power className="w-5 h-5 shrink-0" />
                  <span>{isSwitchOn ? copy.switchOn : copy.switchOff}</span>
                </span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-black/15">
                  {isSwitchOn ? "ON" : "OFF"}
                </span>
              </button>
            </div>

            {/* 4-Stop Speed-Breaker Resistor Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="resistor-slider"
                  className="text-xs font-bold text-slate-500"
                >
                  {copy.resistorLabel}
                </label>
                <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                  {stop.label}
                </span>
              </div>

              <input
                id="resistor-slider"
                type="range"
                min={0}
                max={3}
                step={1}
                value={resistorIdx}
                onChange={(e) => setResistorIdx(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />

              {/* 4 Clickable Stop Buttons for easy thumb tapping */}
              <div className="grid grid-cols-4 gap-2">
                {RESISTOR_STOPS.map((item) => {
                  const active = item.index === resistorIdx;
                  return (
                    <button
                      key={item.ohms}
                      type="button"
                      onClick={() => setResistorIdx(item.index)}
                      className={`min-h-[44px] px-1.5 py-2 rounded-xl font-mono text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? item.ohms === 0
                            ? "bg-rose-600 text-white border-rose-700"
                            : "bg-blue-600 text-white border-blue-700"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Circuit Outcome Explanation */}
            <div
              className={`rounded-xl p-4 border space-y-2 ${
                feedback.tone === "danger"
                  ? "bg-rose-50 border-rose-300 text-rose-950"
                  : feedback.tone === "bright"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                  : feedback.tone === "medium"
                  ? "bg-amber-50 border-amber-200 text-amber-950"
                  : feedback.tone === "dim"
                  ? "bg-blue-50 border-blue-200 text-blue-950"
                  : "bg-slate-50 border-slate-200 text-slate-800"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-base flex items-center gap-1.5">
                  {feedback.tone !== "danger" && (
                    <Zap className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.title}</span>
                </h3>
                <button
                  type="button"
                  onClick={handleListen}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white border border-black/10 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{copy.hearExplanation}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm leading-relaxed">{feedback.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
