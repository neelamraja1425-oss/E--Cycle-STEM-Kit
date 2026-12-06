import { Language } from "../types.ts";

export const UI_COPY: Record<
  Language,
  {
    appName: string;
    resumeBannerTitle: string;
    resumeContinue: string;
    resumeStartFresh: string;
    tabs: {
      ar: string;
      screen: string;
      scan: string;
    };
    ar: {
      selectExperiment: string;
      startCamera: string;
      retryCamera: string;
      pause: string;
      resume: string;
      freeze: string;
      unfreeze: string;
      frozenTag: string;
      pausedTag: string;
      simTip: string;
      stepLabel: (current: number, total: number) => string;
      listen: string;
      stopVoice: string;
      back: string;
      notWorking: string;
      next: string;
      completed: string;
      checklistTitle: string;
      close: string;
      ewasteLabel: string;
      partsLabel: string;
    };
    screen: {
      title: string;
      subtitle: string;
      switchLabel: string;
      switchOn: string;
      switchOff: string;
      resistorLabel: string;
      noSpeedBreaker: string;
      hearExplanation: string;
      states: {
        offTitle: string;
        offDesc: string;
        fusedTitle: string;
        fusedDesc: string;
        brightTitle: string;
        brightDesc: string;
        mediumTitle: string;
        mediumDesc: string;
        dimTitle: string;
        dimDesc: string;
      };
      voiceSummary: {
        off: string;
        fused: string;
        bright: string;
        medium: string;
        dim: string;
      };
    };
    scan: {
      title: string;
      subtitle: string;
      snapButton: string;
      sampleButton: string;
      analyzing: string;
      emptyPrompt: string;
      safetySafe: string;
      safetyUnsafe: string;
      partsDetected: string;
      connectionSteps: string;
      listenResult: string;
      errorFallback: string;
      apiKeyLabel: string;
      apiKeyPlaceholder: string;
      apiKeyClear: string;
      apiKeyStatusOpenRouter: string;
      apiKeyStatusGemini: string;
      apiKeyStatusEmpty: string;
    };
    doubt: {
      buttonLabel: string;
      modalTitle: string;
      modalSubtitle: string;
      speakButton: string;
      listening: string;
      placeholder: string;
      send: string;
      thinking: string;
      replay: string;
      stopAudio: string;
      samplesLabel: string;
      micUnavailable: string;
    };
  }
> = {
  en: {
    appName: "E-Cycle STEM Lab",
    resumeBannerTitle: "Welcome back! Continue where you left off?",
    resumeContinue: "Continue",
    resumeStartFresh: "Start Fresh",
    tabs: {
      ar: "Build in AR",
      screen: "Try on Screen",
      scan: "Table Scan",
    },
    ar: {
      selectExperiment: "Choose Experiment",
      startCamera: "📷 Start Live Camera",
      retryCamera: "Retry Camera",
      pause: "⏸ Pause",
      resume: "▶ Resume",
      freeze: "📸 Freeze",
      unfreeze: "▶ Live View",
      frozenTag: "FROZEN FRAME — Hands-free desk mode",
      pausedTag: "CAMERA PAUSED",
      simTip: "Simulated 4-Zone Lab Mat (29.7 cm × 21.0 cm) · Open in new tab for live camera",
      stepLabel: (c, t) => `Step ${c} of ${t}`,
      listen: "🔊 Listen / Suno",
      stopVoice: "⏹ Stop",
      back: "⬅ Back",
      notWorking: "🔧 Not Working?",
      next: "Next ➡",
      completed: "🎉 Done!",
      checklistTitle: "Quick Troubleshooting Checklist",
      close: "Close",
      ewasteLabel: "Upcycled E-Waste",
      partsLabel: "Parts Needed",
    },
    screen: {
      title: "Safe 2D Circuit Playground",
      subtitle: "Test how a speed-breaker resistor protects an LED before wiring real parts.",
      switchLabel: "Battery Switch",
      switchOn: "ON (Closed Circuit)",
      switchOff: "OFF (Open Circuit)",
      resistorLabel: "Speed-Breaker (Resistor)",
      noSpeedBreaker: "Direct Wire",
      hearExplanation: "🔊 Listen",
      states: {
        offTitle: "Circuit is OFF",
        offDesc: "The switch is open, so electricity cannot flow from the 9V battery. Flip the switch ON to start!",
        fusedTitle: "💥 LED Fused!",
        fusedDesc: "Zero resistance means NO speed-breaker! Too much current rushed through the tiny LED and burnt it out. Add at least a 220Ω resistor.",
        brightTitle: "Bright Glow (220 Ω)",
        brightDesc: "A 220Ω speed-breaker slows the current just enough to keep the LED safe while shining at full brightness!",
        mediumTitle: "Medium Glow (1 kΩ)",
        mediumDesc: "1,000Ω is a taller speed-breaker, so fewer electrons pass every second and the LED glows softly.",
        dimTitle: "Dim Glow (10 kΩ)",
        dimDesc: "10,000Ω blocks most of the current — only a tiny trickle reaches the LED, creating a gentle night-light glow.",
      },
      voiceSummary: {
        off: "The battery switch is off, so the circuit is open and no current flows.",
        fused: "Boom! LED fused! With zero ohms there is no speed breaker, so too much current rushed in and burnt the LED. Always use a 220 ohm resistor.",
        bright: "At 220 ohms, the resistor acts like a gentle speed breaker. The LED shines bright and stays completely safe.",
        medium: "At 1 kilo ohm, the speed breaker is taller, so medium current flows and the LED glows moderately.",
        dim: "At 10 kilo ohms, resistance is very high, so only a tiny trickle of current flows and the LED glows dimly.",
      },
    },
    scan: {
      title: "Table Scan & Safety Check",
      subtitle: "Snap your e-waste parts to check safety and get paired color-dot wiring guides.",
      snapButton: "Snap Parts on Table",
      sampleButton: "Try Sample Circuit Photo",
      analyzing: "Scanning parts & checking safety...",
      emptyPrompt: "Take a photo of parts on your desk or try the sample circuit photo to see paired Red & Blue wiring dots.",
      safetySafe: "SAFE FOR CLASS 8 LAB",
      safetyUnsafe: "UNSAFE — DO NOT POWER",
      partsDetected: "Identified Components",
      connectionSteps: "Color-Matching Steps",
      listenResult: "🔊 Listen / Suno",
      errorFallback: "Could not scan image right now. Please try again.",
      apiKeyLabel: "Paste API Key (OpenRouter sk-or-... or Gemini AIza...)",
      apiKeyPlaceholder: "sk-or-v1-... or AIza...",
      apiKeyClear: "Clear",
      apiKeyStatusOpenRouter: "OpenRouter Free Key Active",
      apiKeyStatusGemini: "Gemini Key Active",
      apiKeyStatusEmpty: "Paste your AIza... or sk-or-... key",
    },
    doubt: {
      buttonLabel: "🎤 Doubt Poocho",
      modalTitle: "Doubt Poocho — Science Helper",
      modalSubtitle: "Ask any question about your circuit in English, Hinglish, or Hindi.",
      speakButton: "🎙️ Speak Doubt",
      listening: "Listening... Speak now",
      placeholder: "Type your doubt here...",
      send: "Send",
      thinking: "Thinking of an easy example...",
      replay: "🔊 Read Aloud",
      stopAudio: "⏹ Stop Audio",
      samplesLabel: "Quick Sample Doubts",
      micUnavailable: "Voice mic is not available in this browser — type your doubt or tap a sample question below!",
    },
  },
  hinglish: {
    appName: "E-Cycle STEM Lab",
    resumeBannerTitle: "Wapas swagat hai! Jahan chhoda tha wahin se shuru karein?",
    resumeContinue: "Continue",
    resumeStartFresh: "Start Fresh",
    tabs: {
      ar: "Build in AR",
      screen: "Try on Screen",
      scan: "Table Scan",
    },
    ar: {
      selectExperiment: "Experiment Chuno",
      startCamera: "📷 Start Live Camera",
      retryCamera: "Camera Dobara Try Karein",
      pause: "⏸ Pause",
      resume: "▶ Resume",
      freeze: "📸 Freeze",
      unfreeze: "▶ Live View",
      frozenTag: "FROZEN FRAME — Phone desk par rakh kar dono haath se banao",
      pausedTag: "CAMERA PAUSED",
      simTip: "Simulated 4-Zone Lab Mat (29.7 cm × 21.0 cm) · Live camera ke liye naye tab mein kholein",
      stepLabel: (c, t) => `Step ${c} of ${t}`,
      listen: "🔊 Listen / Suno",
      stopVoice: "⏹ Roko",
      back: "⬅ Back",
      notWorking: "🔧 Not Working?",
      next: "Next ➡",
      completed: "🎉 Poora Hua!",
      checklistTitle: "Jhatpat Troubleshooting Checklist",
      close: "Band Karein",
      ewasteLabel: "Upcycled E-Waste",
      partsLabel: "Zaroori Samaan",
    },
    screen: {
      title: "Safe 2D Circuit Playground",
      subtitle: "Asli wires jodne se pehle screen par dekho speed-breaker resistor LED ko kaise bachata hai.",
      switchLabel: "Battery Switch",
      switchOn: "ON (Circuit Band / Chalu)",
      switchOff: "OFF (Circuit Khula)",
      resistorLabel: "Speed-Breaker (Resistor)",
      noSpeedBreaker: "Seedha Wire",
      hearExplanation: "🔊 Suno",
      states: {
        offTitle: "Circuit OFF Hai",
        offDesc: "Switch band hai isliye 9V battery se current nahi beh raha. Shuru karne ke liye Switch ON karo!",
        fusedTitle: "💥 LED Fused!",
        fusedDesc: "0 Ω par koi speed-breaker nahi hai! Bahut zyada current ek saath LED mein ghus gaya aur woh jal gayi. Kam se kam 220Ω resistor lagao.",
        brightTitle: "Tez Roshni — Bright Glow (220 Ω)",
        brightDesc: "220Ω ka speed-breaker current ko itna control karta hai ki LED bilkul safe rehti hai aur poori roshni deti hai!",
        mediumTitle: "Medium Glow (1 kΩ)",
        mediumDesc: "1,000Ω ek bada speed-breaker hai, isliye kam current guzarta hai aur LED thodi halki jalti hai.",
        dimTitle: "Halki Roshni — Dim Glow (10 kΩ)",
        dimDesc: "10,000Ω lagbhag poora current rok leta hai — sirf thoda sa current jaata hai aur LED bilkul dim jalti hai.",
      },
      voiceSummary: {
        off: "बैटरी स्विच बंद है, इसलिए सर्किट खुला है और कोई करंट नहीं बह रहा है।",
        fused: "धमाका! एल-ई-डी फ्यूज हो गई! शून्य ओम पर कोई स्पीड-ब्रेकर नहीं था, इसलिए बहुत तेज़ करंट आकर एल-ई-डी को जला गया। हमेशा कम से कम 220 ओम रेसिस्टर लगाओ।",
        bright: "220 ओम पर रेसिस्टर एक सही स्पीड-ब्रेकर की तरह काम करता है। एल-ई-डी सुरक्षित रहती है और पूरी तेज़ रोशनी देती है।",
        medium: "1 किलो-ओम पर स्पीड-ब्रेकर बड़ा हो जाता है, इसलिए मध्यम करंट जाता है और एल-ई-डी मध्यम चमकती है।",
        dim: "10 किलो-ओम पर प्रतिरोध बहुत ज़्यादा होता है, इसलिए बहुत हल्का करंट जाता है और एल-ई-डी धीमी रोशनी देती है।",
      },
    },
    scan: {
      title: "Table Scan aur Safety Check",
      subtitle: "Apne e-waste parts ki photo lo — AI safety batayega aur Red/Blue dots lagayega.",
      snapButton: "Snap Parts on Table",
      sampleButton: "Try Sample Circuit Photo",
      analyzing: "Parts check aur safety scan ho raha hai...",
      emptyPrompt: "Apne desk par rakhe parts ki photo kheecho ya Sample Circuit Photo par tap karo.",
      safetySafe: "SAFE — Class 8 Lab ke liye theek hai",
      safetyUnsafe: "UNSAFE — Isse Power Mat Lagao!",
      partsDetected: "Pehchane Gaye Parts",
      connectionSteps: "Color-Matching Steps",
      listenResult: "🔊 Suno",
      errorFallback: "Photo scan karne mein dikkat aayi. Dobara koshish karein.",
      apiKeyLabel: "Paste API Key (OpenRouter sk-or-... ya Gemini AIza...)",
      apiKeyPlaceholder: "sk-or-v1-... ya AIza...",
      apiKeyClear: "Clear",
      apiKeyStatusOpenRouter: "OpenRouter Free Key Chalu Hai",
      apiKeyStatusGemini: "Gemini Key Chalu Hai",
      apiKeyStatusEmpty: "Apni AIza... ya sk-or-... key paste karein",
    },
    doubt: {
      buttonLabel: "🎤 Doubt Poocho",
      modalTitle: "Doubt Poocho — Science Dost",
      modalSubtitle: "Apne circuit ka koi bhi sawaal poochho — aasan example se samjho.",
      speakButton: "🎙️ Speak Doubt",
      listening: "Sun raha hoon... Boliye",
      placeholder: "Apna doubt yahan likho...",
      send: "Send",
      thinking: "Aasan example soch raha hoon...",
      replay: "🔊 Dobara Suno",
      stopAudio: "⏹ Roko",
      samplesLabel: "Sample Sawaal",
      micUnavailable: "Is browser mein mic available nahi hai — neeche type karein ya sample sawaal par tap karein!",
    },
  },
  hi: {
    appName: "E-Cycle STEM Lab",
    resumeBannerTitle: "वापस स्वागत है! जहाँ छोड़ा था वहीं से जारी रखें?",
    resumeContinue: "जारी रखें",
    resumeStartFresh: "नए सिरे से शुरू करें",
    tabs: {
      ar: "AR में बनाएं",
      screen: "स्क्रीन पर जांचें",
      scan: "टेबल स्कैन",
    },
    ar: {
      selectExperiment: "प्रयोग चुनें",
      startCamera: "📷 लाइव कैमरा शुरू करें",
      retryCamera: "कैमरा फिर से चलाएं",
      pause: "⏸ रोकें",
      resume: "▶ चलाएं",
      freeze: "📸 फ्रीज़ करें",
      unfreeze: "▶ लाइव व्यू",
      frozenTag: "फ्रीज़ फ्रेम — फ़ोन मेज़ पर रखकर दोनों हाथों से बनाएं",
      pausedTag: "कैमरा रुका हुआ है",
      simTip: "सिम्युलेटेड 4-ज़ोन लैब मैट (29.7 cm × 21.0 cm) · लाइव कैमरे के लिए नए टैब में खोलें",
      stepLabel: (c, t) => `चरण ${c} / ${t}`,
      listen: "🔊 सुनें",
      stopVoice: "⏹ रोकें",
      back: "⬅ पीछे",
      notWorking: "🔧 काम नहीं कर रहा?",
      next: "आगे ➡",
      completed: "🎉 पूरा हुआ!",
      checklistTitle: "त्वरित जांच सूची (Troubleshooting)",
      close: "बंद करें",
      ewasteLabel: "रीसाइकल्ड ई-कचरा",
      partsLabel: "आवश्यक पुर्ज़े",
    },
    screen: {
      title: "सुरक्षित 2D सर्किट प्लेग्राउंड",
      subtitle: "असली तार जोड़ने से पहले देखें कि स्पीड-ब्रेकर रेसिस्टर एलईडी को कैसे बचाता है।",
      switchLabel: "बैटरी स्विच",
      switchOn: "ON (सर्किट चालू)",
      switchOff: "OFF (सर्किट बंद)",
      resistorLabel: "स्पीड-ब्रेकर (रेसिस्टर)",
      noSpeedBreaker: "सीधा तार",
      hearExplanation: "🔊 सुनें",
      states: {
        offTitle: "सर्किट बंद है (OFF)",
        offDesc: "स्विच खुला है इसलिए 9V बैटरी से करंट नहीं बह रहा। शुरू करने के लिए स्विच ON करें!",
        fusedTitle: "💥 एलईडी फ्यूज़ हो गई!",
        fusedDesc: "0 Ω पर कोई स्पीड-ब्रेकर नहीं है! बहुत तेज़ करंट एक साथ एलईडी में चला गया और वह जल गई। कम से कम 220Ω रेसिस्टर लगाएं।",
        brightTitle: "तेज़ रोशनी (220 Ω)",
        brightDesc: "220Ω का स्पीड-ब्रेकर करंट को इतना नियंत्रित करता है कि एलईडी सुरक्षित रहती है और पूरी चमक देती है!",
        mediumTitle: "मध्यम रोशनी (1 kΩ)",
        mediumDesc: "1,000Ω बड़ा स्पीड-ब्रेकर है, इसलिए मध्यम करंट जाता है और एलईडी मध्यम चमकती है।",
        dimTitle: "धीमी रोशनी (10 kΩ)",
        dimDesc: "10,000Ω लगभग सारा करंट रोक देता है — बहुत थोड़ा करंट जाता है जिससे हल्की रोशनी आती है।",
      },
      voiceSummary: {
        off: "बैटरी स्विच बंद है, इसलिए सर्किट खुला है और कोई करंट नहीं बह रहा है।",
        fused: "धमाका! एल-ई-डी फ्यूज़ हो गई! शून्य ओम पर कोई स्पीड-ब्रेकर नहीं था, इसलिए बहुत तेज़ करंट से एल-ई-डी जल गई। हमेशा कम से कम 220 ओम रेसिस्टर लगाएं।",
        bright: "220 ओम पर रेसिस्टर सही स्पीड-ब्रेकर जैसा काम करता है। एल-ई-डी सुरक्षित रहती है और पूरी तेज़ रोशनी देती है।",
        medium: "1 किलो-ओम पर स्पीड-ब्रेकर बड़ा होता है, इसलिए मध्यम करंट बहता है और एल-ई-डी मध्यम चमकती है।",
        dim: "10 किलो-ओम पर प्रतिरोध बहुत ज़्यादा होता है, इसलिए बहुत हल्का करंट जाता है और एल-ई-डी धीमी चमकती है।",
      },
    },
    scan: {
      title: "टेबल स्कैन और सुरक्षा जांच",
      subtitle: "अपने ई-वेस्ट पुर्ज़ों की फोटो लें — एआई सुरक्षा जांचेगा और लाल-नीले डॉट्स दिखाएगा।",
      snapButton: "टेबल के पुर्ज़ों की फोटो लें",
      sampleButton: "सैंपल सर्किट फोटो आज़माएं",
      analyzing: "पुर्ज़े और सुरक्षा जांचे जा रहे हैं...",
      emptyPrompt: "मेज़ पर रखे पुर्ज़ों की फोटो लें या सैंपल सर्किट फोटो बटन दबाएं।",
      safetySafe: "सुरक्षित — कक्षा 8 लैब के लिए ठीक है",
      safetyUnsafe: "असुरक्षित — इसे बिजली न दें!",
      partsDetected: "पहचाने गए पुर्ज़े",
      connectionSteps: "रंग-मिलान चरण",
      listenResult: "🔊 सुनें",
      errorFallback: "फोटो स्कैन करने में समस्या आई। कृपया फिर प्रयास करें।",
      apiKeyLabel: "API Key पेस्ट करें (OpenRouter sk-or-... या Gemini AIza...)",
      apiKeyPlaceholder: "sk-or-v1-... या AIza...",
      apiKeyClear: "हटाएं",
      apiKeyStatusOpenRouter: "OpenRouter फ्री की सक्रिय है",
      apiKeyStatusGemini: "Gemini की सक्रिय है",
      apiKeyStatusEmpty: "अपनी AIza... या sk-or-... Key पेस्ट करें",
    },
    doubt: {
      buttonLabel: "🎤 डाउट पूछो",
      modalTitle: "डाउट पूछो — विज्ञान सहायक",
      modalSubtitle: "अपने प्रयोग से जुड़ा कोई भी सवाल पूछें और आसान उदाहरण से समझें।",
      speakButton: "🎙️ बोलकर पूछें",
      listening: "सुन रहा हूँ... अब बोलिए",
      placeholder: "अपना सवाल यहाँ लिखें...",
      send: "भेजें",
      thinking: "आसान उदाहरण सोच रहा हूँ...",
      replay: "🔊 फिर से सुनें",
      stopAudio: "⏹ रोकें",
      samplesLabel: "त्वरित उदाहरण सवाल",
      micUnavailable: "इस ब्राउज़र में माइक उपलब्ध नहीं है — नीचे टाइप करें या उदाहरण सवाल चुनें!",
    },
  },
};

export const SAMPLE_DOUBTS = [
  "Resistor kya hota hai?",
  "LED kyun nahi jal rahi?",
  "Plus-minus ulta lage toh?",
];
