import { useEffect, useState } from "react";
import { Camera, Cpu, ScanLine } from "lucide-react";
import { BuildInArTab } from "./components/BuildInArTab.tsx";
import { DoubtModal } from "./components/DoubtModal.tsx";
import { TableScanTab } from "./components/TableScanTab.tsx";
import { TryOnScreenTab } from "./components/TryOnScreenTab.tsx";
import { EXPERIMENTS } from "./data/curriculum.ts";
import { UI_COPY } from "./data/translations.ts";
import { Experiment, Language, TabId } from "./types.ts";
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  loadUserApiKey,
  saveProgress,
  saveUserApiKey,
} from "./utils/storage.ts";

const LANGUAGES: { id: Language; label: string }[] = [
  { id: "en", label: "English" },
  { id: "hinglish", label: "Hinglish" },
  { id: "hi", label: "हिंदी" },
];

export default function App() {
  const [initialState] = useState(() => {
    const saved = loadProgress();
    return {
      language: saved?.language ?? DEFAULT_PROGRESS.language,
      experimentId: saved?.experimentId ?? DEFAULT_PROGRESS.experimentId,
      stepIndex: saved?.stepIndex ?? DEFAULT_PROGRESS.stepIndex,
      hasResumePrompt: Boolean(saved && saved.stepIndex > 0),
    };
  });

  const [language, setLanguage] = useState<Language>(initialState.language);
  const [experimentId, setExperimentId] = useState<Experiment["id"]>(
    initialState.experimentId
  );
  const [stepIndex, setStepIndex] = useState<number>(initialState.stepIndex);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(
    initialState.hasResumePrompt
  );
  const [activeTab, setActiveTab] = useState<TabId>("ar");
  const [isDoubtOpen, setIsDoubtOpen] = useState(false);
  const [userApiKey, setUserApiKey] = useState<string>(() => loadUserApiKey());

  // Auto-save language, experiment, and step safely
  useEffect(() => {
    saveProgress({ language, experimentId, stepIndex });
  }, [language, experimentId, stepIndex]);

  const handleApiKeyChange = (nextKey: string) => {
    setUserApiKey(nextKey);
    saveUserApiKey(nextKey);
  };

  const copy = UI_COPY[language];
  const activeExperiment =
    EXPERIMENTS.find((e) => e.id === experimentId) ?? EXPERIMENTS[0];

  const handleSelectExperiment = (id: Experiment["id"]) => {
    setExperimentId(id);
    setStepIndex(0);
    setShowResumeBanner(false);
  };

  const handleStartFresh = () => {
    clearProgress();
    setExperimentId("magic-dimmer");
    setStepIndex(0);
    setShowResumeBanner(false);
  };

  const handleContinue = () => {
    setActiveTab("ar");
    setShowResumeBanner(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24">
      {/* Compact Sticky Top Header */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-2 sm:gap-6">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 truncate">
              {copy.appName}
            </span>
          </div>

          {/* 3-Way Language Toggle */}
          <div
            className="flex items-center gap-0.5 p-1 bg-slate-100 rounded-xl border border-slate-200 shrink-0"
            role="group"
            aria-label="Language selector"
          >
            {LANGUAGES.map((langOption) => {
              const active = language === langOption.id;
              return (
                <button
                  key={langOption.id}
                  type="button"
                  onClick={() => setLanguage(langOption.id)}
                  className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {langOption.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 pt-4 space-y-4">
        {/* Welcome Back Resume Banner (shown only if saved progress > Step 1) */}
        {showResumeBanner && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm font-bold text-blue-950">
              {copy.resumeBannerTitle}
              <span className="block text-xs font-medium text-blue-800 mt-0.5">
                {activeExperiment.title[language]} · Step {stepIndex + 1} of 3
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleContinue}
                className="min-h-[40px] px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                {copy.resumeContinue}
              </button>
              <button
                type="button"
                onClick={handleStartFresh}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-blue-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                {copy.resumeStartFresh}
              </button>
            </div>
          </div>
        )}

        {/* Active Tab Views */}
        {activeTab === "ar" && (
          <BuildInArTab
            language={language}
            experimentId={experimentId}
            stepIndex={stepIndex}
            isDoubtModalOpen={isDoubtOpen}
            onSelectExperiment={handleSelectExperiment}
            onChangeStep={setStepIndex}
          />
        )}

        {activeTab === "screen" && <TryOnScreenTab language={language} />}

        {activeTab === "scan" && (
          <TableScanTab
            language={language}
            apiKey={userApiKey}
            onChangeApiKey={handleApiKeyChange}
          />
        )}
      </main>

      {/* Floating "🎤 Doubt Poocho" Button */}
      <button
        type="button"
        onClick={() => setIsDoubtOpen(true)}
        className="fixed bottom-20 right-4 z-40 min-h-[48px] px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-extrabold text-sm shadow-lg border border-amber-500 flex items-center gap-2 transition-all cursor-pointer"
      >
        <span>{copy.doubt.buttonLabel}</span>
      </button>

      {/* Bottom Navigation Bar with 3 Tabs */}
      <nav
        aria-label="Primary Tabs"
        className="fixed bottom-0 left-0 right-0 z-30 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200"
      >
        <div className="max-w-3xl mx-auto h-full grid grid-cols-3 items-center px-2">
          {[
            {
              id: "ar" as TabId,
              label: copy.tabs.ar,
              icon: Camera,
            },
            {
              id: "screen" as TabId,
              label: copy.tabs.screen,
              icon: Cpu,
            },
            {
              id: "scan" as TabId,
              label: copy.tabs.scan,
              icon: ScanLine,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors cursor-pointer ${
                  active
                    ? "text-blue-700 font-extrabold"
                    : "text-slate-500 hover:text-slate-800 font-semibold"
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="text-[11px] sm:text-xs whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating Doubt Poocho Modal */}
      <DoubtModal
        isOpen={isDoubtOpen}
        language={language}
        experiment={activeExperiment}
        stepIndex={stepIndex}
        apiKey={userApiKey}
        onClose={() => setIsDoubtOpen(false)}
      />
    </div>
  );
}
