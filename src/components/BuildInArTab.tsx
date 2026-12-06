import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Pause,
  Play,
  RefreshCw,
  Snowflake,
  Volume2,
  Square,
  Wrench,
  X,
} from "lucide-react";
import { EXPERIMENTS } from "../data/curriculum.ts";
import { UI_COPY } from "../data/translations.ts";
import { Experiment, Language } from "../types.ts";
import { speakText, stopSpeech } from "../utils/speech.ts";
import {
  SimulatedLabMat,
  drawFrozenOverlayToCanvas,
} from "./SimulatedLabMat.tsx";

interface BuildInArTabProps {
  language: Language;
  experimentId: Experiment["id"];
  stepIndex: number;
  isDoubtModalOpen: boolean;
  onSelectExperiment: (id: Experiment["id"]) => void;
  onChangeStep: (nextIndex: number) => void;
}

type CameraMode = "idle" | "starting" | "live" | "simulated-blocked";

export const BuildInArTab: React.FC<BuildInArTabProps> = ({
  language,
  experimentId,
  stepIndex,
  isDoubtModalOpen,
  onSelectExperiment,
  onChangeStep,
}) => {
  const copy = UI_COPY[language].ar;
  const experiment =
    EXPERIMENTS.find((e) => e.id === experimentId) ?? EXPERIMENTS[0];
  const step = experiment.steps[stepIndex] ?? experiment.steps[0];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const freezeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraMode, setCameraMode] = useState<CameraMode>("idle");
  const [isPaused, setIsPaused] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCameraStream();
      stopSpeech();
    };
  }, [stopCameraStream]);

  // Pause live camera automatically whenever Doubt Poocho modal opens
  useEffect(() => {
    if (isDoubtModalOpen && cameraMode === "live" && videoRef.current && !isPaused) {
      videoRef.current.pause();
      setIsPaused(true);
    }
  }, [isDoubtModalOpen, cameraMode, isPaused]);

  // Reset checklist checks when switching experiment
  useEffect(() => {
    setCheckedItems({});
  }, [experimentId]);

  const startLiveCamera = async () => {
    setIsFrozen(false);
    setIsPaused(false);
    setCameraMode("starting");

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraMode("simulated-blocked");
      return;
    }

    stopCameraStream();

    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
    } catch {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      } catch {
        setCameraMode("simulated-blocked");
        return;
      }
    }

    streamRef.current = stream;
    setCameraMode("live");

    requestAnimationFrame(() => {
      if (videoRef.current && stream) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {
          // Autoplay fallback handled by muted + playsInline
        });
      }
    });
  };

  const handleTogglePause = () => {
    if (isFrozen) {
      setIsFrozen(false);
    }
    if (cameraMode === "live" && videoRef.current) {
      if (isPaused) {
        videoRef.current.play().catch(() => {});
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const handleToggleFreeze = () => {
    if (isFrozen) {
      setIsFrozen(false);
      if (cameraMode === "live" && videoRef.current && !isPaused) {
        videoRef.current.play().catch(() => {});
      }
      return;
    }

    setIsFrozen(true);
    requestAnimationFrame(() => {
      if (freezeCanvasRef.current) {
        drawFrozenOverlayToCanvas(
          freezeCanvasRef.current,
          step,
          language,
          cameraMode === "live" ? videoRef.current : null,
          experiment.id
        );
      }
    });
  };

  // Re-draw frozen canvas if user navigates steps while frozen
  useEffect(() => {
    if (isFrozen && freezeCanvasRef.current) {
      drawFrozenOverlayToCanvas(
        freezeCanvasRef.current,
        step,
        language,
        cameraMode === "live" ? videoRef.current : null,
        experiment.id
      );
    }
  }, [isFrozen, step, language, cameraMode, experiment.id]);

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    speakText(
      step.voiceScript[language],
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleStepNav = (nextIndex: number) => {
    stopSpeech();
    setIsSpeaking(false);
    onChangeStep(nextIndex);
  };

  const toggleChecklistItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-4">
      {/* Experiment Selector & Metadata Strip */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex-1 min-w-0">
            <label
              htmlFor="experiment-select"
              className="block text-xs font-semibold text-slate-500 mb-1"
            >
              {copy.selectExperiment}
            </label>
            <select
              id="experiment-select"
              value={experiment.id}
              onChange={(e) => {
                stopSpeech();
                setIsSpeaking(false);
                onSelectExperiment(e.target.value as Experiment["id"]);
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {EXPERIMENTS.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.title[language]}
                </option>
              ))}
            </select>
          </div>
          <div className="text-xs text-slate-600 md:max-w-sm">
            <div className="font-semibold text-slate-800">
              {experiment.concept[language]}
            </div>
            <div className="mt-0.5 text-slate-500">
              {copy.ewasteLabel}: {experiment.ewasteSource[language]}
            </div>
          </div>
        </div>
      </div>

      {/* Main Responsive Split: Viewport + Step Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left/Top: Resilient Camera Workbench */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
          {/* Viewport Container */}
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
            {/* Live Video Element */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${
                cameraMode === "live" && !isFrozen ? "block" : "hidden"
              }`}
            />

            {/* Simulated 4-Zone Lab Mat (shown when idle or camera blocked) */}
            {cameraMode !== "live" && !isFrozen && (
              <div className="w-full h-full">
                <SimulatedLabMat
                  experimentId={experiment.id}
                  stepIndex={stepIndex}
                />
              </div>
            )}

            {/* Static Frozen Canvas */}
            <canvas
              ref={freezeCanvasRef}
              className={`w-full h-full object-contain bg-slate-900 ${
                isFrozen ? "block" : "hidden"
              }`}
            />

            {/* Glowing Animated Color-Coded Guide Dots (when not frozen on canvas) */}
            {!isFrozen && (
              <div className="absolute inset-0 pointer-events-none">
                {[
                  {
                    dot: step.dot1,
                    bg: "bg-[#FF1744]",
                    ring: "bg-[#FF1744]/40",
                  },
                  {
                    dot: step.dot2,
                    bg: "bg-[#00C853]",
                    ring: "bg-[#00C853]/40",
                  },
                ].map(({ dot, bg, ring }) => (
                  <div
                    key={dot.id}
                    style={{
                      left: `${dot.x}%`,
                      top: `${dot.y}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out flex flex-col items-center"
                  >
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`ar-pulse-ring absolute w-12 h-12 rounded-full ${ring}`}
                      />
                      <span
                        className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full ${bg} border-2 border-white shadow-lg flex items-center justify-center text-white font-extrabold text-base`}
                      >
                        {dot.id}
                      </span>
                    </div>
                    <span className="mt-1.5 px-2 py-0.5 rounded-md bg-slate-900/88 text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap shadow-sm">
                      {dot.label[language]}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Paused Overlay Indicator */}
            {isPaused && !isFrozen && (
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                <div className="px-4 py-2 rounded-xl bg-slate-900/90 text-white text-sm font-bold tracking-wide">
                  {copy.pausedTag}
                </div>
              </div>
            )}

            {/* Frozen Badge Banner */}
            {isFrozen && (
              <div className="absolute top-3 left-3 right-3 flex justify-center pointer-events-none">
                <div className="px-3 py-1.5 rounded-lg bg-blue-600/95 text-white text-xs font-bold shadow-md text-center">
                  {copy.frozenTag}
                </div>
              </div>
            )}

            {/* Start Live Camera Overlay CTA when idle */}
            {cameraMode === "idle" && !isFrozen && (
              <div className="absolute bottom-3 left-3 right-3 flex justify-center">
                <button
                  type="button"
                  onClick={startLiveCamera}
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold text-sm sm:text-base shadow-lg flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Camera className="w-5 h-5 shrink-0" />
                  <span>{copy.startCamera}</span>
                </button>
              </div>
            )}
          </div>

          {/* Preview Iframe / Simulated Mat Tip Bar */}
          {cameraMode !== "live" && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <span className="font-medium">{copy.simTip}</span>
              {cameraMode === "simulated-blocked" && (
                <button
                  type="button"
                  onClick={startLiveCamera}
                  className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {copy.retryCamera}
                </button>
              )}
            </div>
          )}

          {/* Camera Workbench Toolbar: Pause & Freeze */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleTogglePause}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                isPaused
                  ? "bg-amber-500 text-white border-amber-600 hover:bg-amber-600"
                  : "bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200"
              }`}
            >
              {isPaused ? (
                <>
                  <Play className="w-4 h-4 shrink-0" />
                  <span>{copy.resume}</span>
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 shrink-0" />
                  <span>{copy.pause}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleFreeze}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                isFrozen
                  ? "bg-blue-600 text-white border-blue-700 hover:bg-blue-700"
                  : "bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200"
              }`}
            >
              <Snowflake className="w-4 h-4 shrink-0" />
              <span>{isFrozen ? copy.unfreeze : copy.freeze}</span>
            </button>
          </div>
        </div>

        {/* Right/Bottom: Guided Step Card & Voiceover */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            {/* Step Progress Line (Unboxed clean metadata per Zero-Pill rule) */}
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-bold text-blue-700 tracking-tight">
                {copy.stepLabel(stepIndex + 1, experiment.steps.length)}
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600 font-semibold">
                  {step.zoneHint[language]}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {experiment.steps.map((s, idx) => (
                  <button
                    key={s.stepNumber}
                    type="button"
                    aria-label={`Step ${idx + 1}`}
                    onClick={() => handleStepNav(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === stepIndex
                        ? "w-7 bg-blue-600"
                        : idx < stepIndex
                        ? "w-2.5 bg-emerald-500"
                        : "w-2.5 bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Step Title & Instruction */}
            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-slate-900 leading-snug text-balance">
                {step.title[language]}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {step.instruction[language]}
              </p>
            </div>

            {/* Legend for Red Dot 1 & Green Dot 2 */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                <span className="w-6 h-6 rounded-full bg-[#FF1744] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="text-xs font-bold text-rose-950 leading-tight">
                  {step.dot1.label[language]}
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="w-6 h-6 rounded-full bg-[#00C853] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  2
                </span>
                <span className="text-xs font-bold text-emerald-950 leading-tight">
                  {step.dot2.label[language]}
                </span>
              </div>
            </div>

            {/* Crystal-Clear Voiceover Button */}
            <button
              type="button"
              onClick={handleListen}
              className={`w-full min-h-[50px] px-4 py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer ${
                isSpeaking
                  ? "bg-amber-500 text-white hover:bg-amber-600"
                  : "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100"
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-5 h-5 fill-current shrink-0" />
                  <span>{copy.stopVoice}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5 shrink-0" />
                  <span>{copy.listen}</span>
                </>
              )}
            </button>

            {/* 3 Large Touch Action Buttons: Back, Not Working?, Next */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => handleStepNav(Math.max(0, stepIndex - 1))}
                className="min-h-[50px] px-2 py-2.5 rounded-xl font-bold text-sm border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {copy.back}
              </button>

              <button
                type="button"
                onClick={() => setShowChecklist(true)}
                className="min-h-[50px] px-2 py-2.5 rounded-xl font-bold text-sm border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                {copy.notWorking}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (stepIndex < experiment.steps.length - 1) {
                    handleStepNav(stepIndex + 1);
                  } else {
                    handleStepNav(0);
                  }
                }}
                className="min-h-[50px] px-2 py-2.5 rounded-xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                {stepIndex === experiment.steps.length - 1
                  ? copy.completed
                  : copy.next}
              </button>
            </div>
          </div>

          {/* Compact Parts List Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
            <h3 className="text-xs font-bold text-slate-500 mb-2">
              {copy.partsLabel}
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {experiment.parts.map((part, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold" aria-hidden="true">
                    •
                  </span>
                  <span>{part[language]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Troubleshooting Checklist Modal */}
      {showChecklist && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="troubleshoot-title"
        >
          <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3
                  id="troubleshoot-title"
                  className="text-lg font-extrabold text-slate-900"
                >
                  {copy.checklistTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowChecklist(false)}
                className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
                aria-label={copy.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {experiment.troubleshootChecklist.map((item, idx) => {
                const isChecked = !!checkedItems[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleChecklistItem(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                      isChecked
                        ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                        : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        isChecked ? "text-emerald-600" : "text-slate-400"
                      }`}
                    />
                    <span className="text-sm font-medium leading-relaxed">
                      {item[language]}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowChecklist(false)}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
            >
              {copy.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
