export type Language = "en" | "hinglish" | "hi";

export type TabId = "ar" | "screen" | "scan";

export interface LocalizedText {
  en: string;
  hinglish: string;
  hi: string;
}

export interface GuideDot {
  id: "1" | "2";
  x: number; // 0 to 100 percentage of viewport width
  y: number; // 0 to 100 percentage of viewport height
  label: LocalizedText;
}

export interface ExperimentStep {
  stepNumber: number;
  zoneHint: LocalizedText;
  title: LocalizedText;
  instruction: LocalizedText;
  /**
   * Crucial Pronunciation Rule:
   * - en: English script read with en-IN
   * - hinglish & hi: Clean Devanagari Hindi script with phonetic English terms
   *   (e.g., रेसिस्टर, स्पीड-ब्रेकर, बैटरी) read with hi-IN at rate 0.92.
   */
  voiceScript: LocalizedText;
  dot1: GuideDot;
  dot2: GuideDot;
}

export interface Experiment {
  id: "magic-dimmer" | "cooling-fan" | "auto-night-lamp";
  number: number;
  title: LocalizedText;
  concept: LocalizedText;
  ewasteSource: LocalizedText;
  parts: LocalizedText[];
  troubleshootChecklist: LocalizedText[];
  steps: [ExperimentStep, ExperimentStep, ExperimentStep];
}

export interface LabProgress {
  language: Language;
  experimentId: Experiment["id"];
  stepIndex: number; // 0, 1, or 2
}

export interface TableDot {
  label: string;
  color: "#FF1744" | "#2979FF";
  x: number; // 0 to 1000
  y: number; // 0 to 1000
}

export interface TableScanResult {
  safety: "SAFE" | "UNSAFE";
  part_name: string;
  explanation: string;
  instructions: string[];
  dots: TableDot[];
}
