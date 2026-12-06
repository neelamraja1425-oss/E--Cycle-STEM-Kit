import React, { useEffect, useRef, useState } from "react";
import { Loader2, Mic, Send, Square, Volume2, X } from "lucide-react";
import { SAMPLE_DOUBTS, UI_COPY } from "../data/translations.ts";
import { Experiment, Language } from "../types.ts";
import { runDoubtHelperRequest } from "../utils/aiClient.ts";
import { speakText, stopSpeech } from "../utils/speech.ts";

interface DoubtModalProps {
  isOpen: boolean;
  language: Language;
  experiment: Experiment;
  stepIndex: number;
  apiKey: string;
  onClose: () => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export const DoubtModal: React.FC<DoubtModalProps> = ({
  isOpen,
  language,
  experiment,
  stepIndex,
  apiKey,
  onClose,
}) => {
  const copy = UI_COPY[language].doubt;
  const step = experiment.steps[stepIndex] ?? experiment.steps[0];

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [voiceText, setVoiceText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopSpeech();
      setIsSpeaking(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
      setIsListening(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const submitQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed || isLoading) return;

    setQuestion(trimmed);
    setIsLoading(true);
    setErrorMsg(null);
    stopSpeech();
    setIsSpeaking(false);

    try {
      const { answer: ans, voiceText: vText } = await runDoubtHelperRequest({
        question: trimmed,
        language,
        experimentTitle: experiment.title[language],
        stepTitle: step.title[language],
        stepInstruction: step.instruction[language],
        apiKey,
      });

      setAnswer(ans);
      setVoiceText(vText);

      if (vText) {
        speakText(
          vText,
          language,
          () => setIsSpeaking(true),
          () => setIsSpeaking(false)
        );
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Could not reach Doubt Helper. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeakDoubt = () => {
    setMicError(null);

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setMicError(copy.micUnavailable);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = language === "en" ? "en-IN" : "hi-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        setIsListening(false);
        if (transcript.trim()) {
          setQuestion(transcript);
          submitQuestion(transcript);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setMicError(copy.micUnavailable);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicError(copy.micUnavailable);
    }
  };

  const handleToggleReplay = () => {
    if (!voiceText) return;
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    speakText(
      voiceText,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doubt-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="doubt-modal-title"
              className="text-lg font-extrabold text-slate-900"
            >
              {copy.modalTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{copy.modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 shrink-0 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Context Line (Unboxed clean metadata) */}
        <div className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
          {experiment.title[language]} · {step.title[language]}
        </div>

        {/* Voice Mic Button */}
        <button
          type="button"
          onClick={handleSpeakDoubt}
          className={`w-full min-h-[50px] px-4 py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isListening
              ? "bg-rose-600 text-white animate-pulse"
              : "bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-xs"
          }`}
        >
          <Mic className="w-5 h-5 shrink-0" />
          <span>{isListening ? copy.listening : copy.speakButton}</span>
        </button>

        {micError && (
          <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
            {micError}
          </p>
        )}

        {/* Text Input + Send */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuestion(question);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={copy.placeholder}
            className="flex-1 min-h-[46px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={isLoading || !question.trim()}
            className="min-h-[46px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{copy.send}</span>
          </button>
        </form>

        {/* 3 Clickable Sample Doubt Chips */}
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-slate-500">
            {copy.samplesLabel}
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_DOUBTS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isLoading}
                onClick={() => submitQuestion(chip)}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-sm font-semibold text-slate-700">
            <Loader2 className="w-5 h-5 animate-spin text-blue-600 shrink-0" />
            <span>{copy.thinking}</span>
          </div>
        )}

        {/* Error State */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
            {errorMsg}
          </div>
        )}

        {/* Answer Card */}
        {answer && !isLoading && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
            <p className="text-sm sm:text-base font-medium text-emerald-950 leading-relaxed">
              {answer}
            </p>
            <button
              type="button"
              onClick={handleToggleReplay}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{copy.stopAudio}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{copy.replay}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
