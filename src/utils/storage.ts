import { Experiment, LabProgress, Language } from "../types.ts";

const STORAGE_KEY = "ecycle_stem_lab_progress_v1";
const API_KEY_STORAGE_KEY = "ecycle_stem_lab_user_api_key_v1";

const VALID_LANGUAGES: Language[] = ["en", "hinglish", "hi"];
const VALID_EXPERIMENTS: Experiment["id"][] = [
  "magic-dimmer",
  "cooling-fan",
  "auto-night-lamp",
];

export const DEFAULT_PROGRESS: LabProgress = {
  language: "en",
  experimentId: "magic-dimmer",
  stepIndex: 0,
};

export function loadProgress(): LabProgress | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return null;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<LabProgress>;
    const language = VALID_LANGUAGES.includes(parsed.language as Language)
      ? (parsed.language as Language)
      : "en";
    const experimentId = VALID_EXPERIMENTS.includes(
      parsed.experimentId as Experiment["id"]
    )
      ? (parsed.experimentId as Experiment["id"])
      : "magic-dimmer";
    const stepIndex =
      typeof parsed.stepIndex === "number" &&
      Number.isInteger(parsed.stepIndex) &&
      parsed.stepIndex >= 0 &&
      parsed.stepIndex <= 2
        ? parsed.stepIndex
        : 0;

    return { language, experimentId, stepIndex };
  } catch {
    return null;
  }
}

export function saveProgress(progress: LabProgress): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or privacy mode failures safely
  }
}

export function clearProgress(): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore safely
  }
}

export function loadUserApiKey(): string {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return "";
    }
    return window.localStorage.getItem(API_KEY_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveUserApiKey(apiKey: string): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    const trimmed = apiKey.trim();
    if (!trimmed) {
      window.localStorage.removeItem(API_KEY_STORAGE_KEY);
    } else {
      window.localStorage.setItem(API_KEY_STORAGE_KEY, trimmed);
    }
  } catch {
    // Ignore safely
  }
}
