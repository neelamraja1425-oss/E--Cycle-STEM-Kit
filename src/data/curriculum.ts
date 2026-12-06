import { Experiment } from "../types.ts";

export const EXPERIMENTS: Experiment[] = [
  {
    id: "magic-dimmer",
    number: 1,
    title: {
      en: "Exp 1: Magic Dimmer LED",
      hinglish: "Exp 1: Magic Dimmer LED",
      hi: "प्रयोग 1: जादुई डिमर एलईडी",
    },
    concept: {
      en: "Resistance as a traffic speed-breaker (220Ω, 1kΩ, 10kΩ)",
      hinglish: "Resistance yaani current ka speed-breaker (220Ω, 1kΩ, 10kΩ)",
      hi: "प्रतिरोध यानी करंट का स्पीड-ब्रेकर (220Ω, 1kΩ, 10kΩ)",
    },
    ewasteSource: {
      en: "Old TV remote LED + broken charger resistor",
      hinglish: "Purane remote ki LED + kharab charger ka resistor",
      hi: "पुराने रिमोट की एलईडी + खराब चार्जर का रेसिस्टर",
    },
    parts: [
      {
        en: "9V Battery + Snap Clip",
        hinglish: "9V Battery + Snap Clip",
        hi: "9V बैटरी + क्लिप",
      },
      {
        en: "220Ω, 1kΩ & 10kΩ Resistors",
        hinglish: "220Ω, 1kΩ aur 10kΩ Resistors",
        hi: "220Ω, 1kΩ और 10kΩ रेसिस्टर",
      },
      {
        en: "5mm Red LED Bulb",
        hinglish: "5mm Red LED Bulb",
        hi: "5mm लाल एलईडी बल्ब",
      },
    ],
    troubleshootChecklist: [
      {
        en: "Align your breadboard's red top-left corner dot with Zone 3 on the Lab Mat.",
        hinglish: "Breadboard ka red top-left dot Lab Mat ke Zone 3 se match karo.",
        hi: "ब्रेडबोर्ड का लाल टॉप-लेफ्ट डॉट लैब मैट के ज़ोन 3 से मिलाएं।",
      },
      {
        en: "Check LED legs: Longer leg (+) must connect through the resistor to the + rail.",
        hinglish: "LED ki lambi taang (+) resistor ke zariye Red (+) rail se judi honi chahiye.",
        hi: "एलईडी की लंबी टांग (+) रेसिस्टर के ज़रिए लाल (+) रेल से जुड़ी होनी चाहिए।",
      },
      {
        en: "Never connect 9V directly to LED without a resistor, or the LED will fuse!",
        hinglish: "9V battery ko bina resistor ke seedha LED se mat jodo, LED fuse ho jayegi!",
        hi: "9V बैटरी को बिना रेसिस्टर के सीधे एलईडी से न जोड़ें, वरना एलईडी फ्यूज हो जाएगी!",
      },
      {
        en: "Test battery charge using the 220Ω resistor path first.",
        hinglish: "Sabse pehle 220Ω resistor lagakar check karo ki battery mein charge hai.",
        hi: "सबसे पहले 220Ω रेसिस्टर लगाकर जांचें कि बैटरी में चार्ज है।",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        zoneHint: {
          en: "1. POWER (Left) → 3. BREADBOARD (Center)",
          hinglish: "1. POWER (Left) → 3. BREADBOARD (Center)",
          hi: "1. पावर (बाएं) → 3. ब्रेडबोर्ड (बीच में)",
        },
        title: {
          en: "Place 9V Battery in Zone 1 & Align Center Breadboard",
          hinglish: "Zone 1 mein 9V Battery rakho aur Center Breadboard set karo",
          hi: "ज़ोन 1 में 9V बैटरी रखें और बीच में ब्रेडबोर्ड सेट करें",
        },
        instruction: {
          en: "Place your 9V battery in Zone 1 (POWER) on the left and align your breadboard (red corner dot top-left) in Zone 3 at the center. Plug Red (+) to the + rail and Black (-) to the - rail.",
          hinglish: "Left side Zone 1 (POWER) mein 9V battery rakho aur center Zone 3 mein breadboard (red dot top-left) rakho. Red (+) wire ko + rail aur Black (-) ko - rail mein lagao.",
          hi: "बाएं ज़ोन 1 (पावर) में 9V बैटरी रखें और बीच ज़ोन 3 में ब्रेडबोर्ड (लाल डॉट ऊपर-बाएं) रखें। लाल (+) तार को + रेल और काले (-) को - रेल में लगाएं।",
        },
        voiceScript: {
          en: "Step 1. Place your 9 volt battery in Zone 1 Power on the left, and align your breadboard in Zone 3 at the center with the red dot at top left. Plug the red positive wire into the plus rail.",
          hinglish: "स्टेप 1. बाईं तरफ ज़ोन 1 पावर में अपनी 9 वोल्ट बैटरी रखो, और बीच में ज़ोन 3 पर ब्रेडबोर्ड को लाल डॉट के हिसाब से सेट करो। लाल पॉजिटिव तार को प्लस रेल में लगाओ।",
          hi: "स्टेप 1. बाईं तरफ ज़ोन 1 पावर में अपनी 9 वोल्ट बैटरी रखें, और बीच में ज़ोन 3 पर ब्रेडबोर्ड को लाल डॉट के हिसाब से सेट करें। लाल पॉजिटिव तार को प्लस रेल में लगाएं।",
        },
        dot1: {
          id: "1",
          x: 14,
          y: 38,
          label: {
            en: "9V Battery (Zone 1)",
            hinglish: "9V Battery (Zone 1)",
            hi: "9V बैटरी (ज़ोन 1)",
          },
        },
        dot2: {
          id: "2",
          x: 38,
          y: 42,
          label: {
            en: "Red Dot Corner (Zone 3)",
            hinglish: "Red Corner Dot (Zone 3)",
            hi: "लाल कोना डॉट (ज़ोन 3)",
          },
        },
      },
      {
        stepNumber: 2,
        zoneHint: {
          en: "2. INPUT / SENSOR (Top) → 4. OUTPUT (Right)",
          hinglish: "2. INPUT / SENSOR (Top) → 4. OUTPUT (Right)",
          hi: "2. इनपुट/सेंसर (ऊपर) → 4. आउटपुट (दाएं)",
        },
        title: {
          en: "Connect 220Ω Speed-Breaker to LED in Zone 4 (OUTPUT)",
          hinglish: "Zone 2 ka 220Ω Speed-Breaker Zone 4 ki LED se jodo",
          hi: "ज़ोन 2 के 220Ω स्पीड-ब्रेकर को ज़ोन 4 की एलईडी से जोड़ें",
        },
        instruction: {
          en: "Place the 220Ω resistor in Zone 2 (INPUT/SENSOR) bridging through the center breadboard to the LONGER leg (+) of the LED in Zone 4 (OUTPUT). Connect the shorter leg (-) back to the - rail.",
          hinglish: "Zone 2 (INPUT) mein 220Ω resistor lagao aur breadboard se hote hue Zone 4 (OUTPUT) ki LED ki LAMBI taang (+) se jodo. Chhoti taang (-) ko - rail se jodo — LED tez jalegi!",
          hi: "ज़ोन 2 (इनपुट) में 220Ω रेसिस्टर लगाएं और ब्रेडबोर्ड से होते हुए ज़ोन 4 (आउटपुट) की एलईडी की लंबी टांग (+) से जोड़ें। छोटी टांग (-) को - रेल से जोड़ें — एलईडी तेज़ जलेगी!",
        },
        voiceScript: {
          en: "Step 2. Connect the 220 ohm resistor from Zone 2 through the center breadboard to the longer positive leg of the LED in Zone 4 Output, and return the short leg to the minus rail.",
          hinglish: "स्टेप 2. ज़ोन 2 से 220 ओम रेसिस्टर को बीच के ब्रेडबोर्ड से जोड़ते हुए ज़ोन 4 आउटपुट में रखी एल-ई-डी की लंबी पॉजिटिव टांग से लगाओ। छोटी टांग को माइनस रेल से जोड़ो — एल-ई-डी चमक उठेगी!",
          hi: "स्टेप 2. ज़ोन 2 से 220 ओम रेसिस्टर को बीच के ब्रेडबोर्ड से जोड़ते हुए ज़ोन 4 आउटपुट में रखी एल-ई-डी की लंबी पॉजिटिव टांग से लगाएं। छोटी टांग को माइनस रेल से जोड़ें — एल-ई-डी चमक उठेगी!",
        },
        dot1: {
          id: "1",
          x: 50,
          y: 21,
          label: {
            en: "220Ω Resistor (Zone 2)",
            hinglish: "220Ω Resistor (Zone 2)",
            hi: "220Ω रेसिस्टर (ज़ोन 2)",
          },
        },
        dot2: {
          id: "2",
          x: 86,
          y: 44,
          label: {
            en: "LED Output (Zone 4)",
            hinglish: "LED Output (Zone 4)",
            hi: "एलईडी आउटपुट (ज़ोन 4)",
          },
        },
      },
      {
        stepNumber: 3,
        zoneHint: {
          en: "2. INPUT Swap: 220Ω → 1kΩ → 10kΩ",
          hinglish: "2. INPUT Swap: 220Ω → 1kΩ → 10kΩ",
          hi: "2. इनपुट बदलाव: 220Ω → 1kΩ → 10kΩ",
        },
        title: {
          en: "Swap Speed-Breakers (1kΩ & 10kΩ) & Watch Dimming!",
          hinglish: "1kΩ aur 10kΩ Speed-Breaker badal kar dekho LED kaise dim hoti hai!",
          hi: "1kΩ और 10kΩ स्पीड-ब्रेकर बदलें और एलईडी को धीमा होते देखें!",
        },
        instruction: {
          en: "Replace the 220Ω resistor with 1kΩ (medium glow), then 10kΩ (soft dim glow). Higher resistance = taller speed-breaker = less current reaching Zone 4!",
          hinglish: "Ab 220Ω hata kar 1kΩ lagao (medium light), phir 10kΩ lagao (halki dim light). Jitna bada speed-breaker, Zone 4 ki LED utni dim!",
          hi: "अब 220Ω हटाकर 1kΩ लगाएं (मध्यम रोशनी), फिर 10kΩ लगाएं (धीमी रोशनी)। जितना बड़ा स्पीड-ब्रेकर, ज़ोन 4 की एलईडी उतनी धीमी!",
        },
        voiceScript: {
          en: "Step 3. Now swap the 220 ohm resistor in Zone 2 with 1 kilo ohm for a medium glow, and 10 kilo ohm for a soft dim glow. Higher resistance acts like a taller speed breaker.",
          hinglish: "स्टेप 3. अब ज़ोन 2 में 220 ओम रेसिस्टर हटाकर 1 किलो-ओम और फिर 10 किलो-ओम रेसिस्टर लगाओ। जितना बड़ा स्पीड-ब्रेकर होगा, करंट उतना धीमा होगा और ज़ोन 4 की एल-ई-डी उतनी ही डिम जलेगी!",
          hi: "स्टेप 3. अब ज़ोन 2 में 220 ओम रेसिस्टर हटाकर 1 किलो-ओम और फिर 10 किलो-ओम रेसिस्टर लगाएं। जितना बड़ा स्पीड-ब्रेकर होगा, करंट उतना धीमा होगा और ज़ोन 4 की एल-ई-डी उतनी ही धीमी जलेगी!",
        },
        dot1: {
          id: "1",
          x: 50,
          y: 21,
          label: {
            en: "Swap 1kΩ / 10kΩ Here",
            hinglish: "Yahan 1kΩ / 10kΩ Lagao",
            hi: "यहाँ 1kΩ / 10kΩ लगाएं",
          },
        },
        dot2: {
          id: "2",
          x: 86,
          y: 44,
          label: {
            en: "Watch LED Brightness",
            hinglish: "LED Roshni Dekho",
            hi: "एलईडी रोशनी देखें",
          },
        },
      },
    ],
  },
  {
    id: "cooling-fan",
    number: 2,
    title: {
      en: "Exp 2: Cooling Fan",
      hinglish: "Exp 2: Cooling Fan",
      hi: "प्रयोग 2: कूलिंग फैन",
    },
    concept: {
      en: "Energy Conversion & Polarity (+ / - wire direction)",
      hinglish: "Energy Conversion aur Polarity (+ / - wire ulta karne ka asar)",
      hi: "ऊर्जा रूपांतरण और ध्रुवता (+ / - तार पलटने का असर)",
    },
    ewasteSource: {
      en: "Old toy car / DVD tray DC motor + plastic bottle cap blade",
      hinglish: "Purani toy car ya DVD drive ki DC motor + paper fan blade",
      hi: "पुराने खिलौने या डीवीडी ड्राइव की डीसी मोटर + पंखे की पत्ती",
    },
    parts: [
      {
        en: "9V Battery + Snap Clip",
        hinglish: "9V Battery + Snap Clip",
        hi: "9V बैटरी + क्लिप",
      },
      {
        en: "Upcycled 5V-9V DC Motor",
        hinglish: "Purani DC Motor",
        hi: "पुरानी डीसी मोटर",
      },
      {
        en: "Paper / Bottle-Cap Propeller",
        hinglish: "Paper ya Bottle-Cap Pankha",
        hi: "कागज़ या ढक्कन का पंखा",
      },
    ],
    troubleshootChecklist: [
      {
        en: "Check if the paper propeller is rubbing against the motor body or mat.",
        hinglish: "Dekho ki pankhe ka blade motor ki body ya mat se takra toh nahi raha.",
        hi: "देखें कि पंखे की पत्ती मोटर या मैट से टकरा तो नहीं रही।",
      },
      {
        en: "Give the motor shaft a gentle finger flick if the battery is slightly low.",
        hinglish: "Agar battery thodi kamzor hai, toh motor shaft ko ungli se halka ghumao.",
        hi: "अगर बैटरी थोड़ी कमज़ोर है, तो मोटर की कील को उंगली से हल्का घुमाएं।",
      },
      {
        en: "Ensure jumper wires on the center breadboard rails sit tightly in the pin holes.",
        hinglish: "Center breadboard ke pin holes mein wires tight lage hone chahiye.",
        hi: "बीच के ब्रेडबोर्ड के पिन होल में तार मज़बूती से लगे होने चाहिए।",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        zoneHint: {
          en: "3. BREADBOARD (Center) → 4. OUTPUT (Right)",
          hinglish: "3. BREADBOARD (Center) → 4. OUTPUT (Right)",
          hi: "3. ब्रेडबोर्ड (बीच) → 4. आउटपुट (दाएं)",
        },
        title: {
          en: "Fit Fan Blade on DC Motor & Place in Zone 4 (OUTPUT)",
          hinglish: "DC Motor par Fan Blade lagao aur Zone 4 mein rakho",
          hi: "डीसी मोटर पर पंखा लगाएं और ज़ोन 4 में रखें",
        },
        instruction: {
          en: "Push your recycled paper or bottle-cap fan blade onto the DC motor shaft. Place the motor securely in Zone 4 (OUTPUT) on the right side of the mat.",
          hinglish: "Bottle-cap ya kagaz ka fan blade DC motor ki pin par lagao. Motor ko mat ke right side Zone 4 (OUTPUT) mein rakho.",
          hi: "बोतल के ढक्कन या कागज़ का पंखा डीसी मोटर की पिन पर लगाएं। मोटर को मैट के दाईं तरफ ज़ोन 4 (आउटपुट) में रखें।",
        },
        voiceScript: {
          en: "Step 1. Push your recycled fan blade onto the DC motor shaft and place the motor in Zone 4 Output on the right.",
          hinglish: "स्टेप 1. अपनी रीसाइकल्ड पंखे की पत्ती को डी-सी मोटर की कील पर लगाओ और मोटर को दाईं तरफ ज़ोन 4 आउटपुट में रखो।",
          hi: "स्टेप 1. अपनी पंखे की पत्ती को डी-सी मोटर की पिन पर लगाएं और मोटर को दाईं तरफ ज़ोन 4 आउटपुट में रखें।",
        },
        dot1: {
          id: "1",
          x: 86,
          y: 44,
          label: {
            en: "Fan Blade Shaft (Zone 4)",
            hinglish: "Fan Blade (Zone 4)",
            hi: "पंखा शाफ्ट (ज़ोन 4)",
          },
        },
        dot2: {
          id: "2",
          x: 86,
          y: 57,
          label: {
            en: "Motor Tabs (Zone 4)",
            hinglish: "Motor Terminals",
            hi: "मोटर टर्मिनल",
          },
        },
      },
      {
        stepNumber: 2,
        zoneHint: {
          en: "1. POWER → 3. BREADBOARD → 4. OUTPUT",
          hinglish: "1. POWER → 3. BREADBOARD → 4. OUTPUT",
          hi: "1. पावर → 3. ब्रेडबोर्ड → 4. आउटपुट",
        },
        title: {
          en: "Route Power Through Breadboard to Motor Tabs A & B",
          hinglish: "Breadboard se Red (+) aur Black (-) ko Motor se jodo",
          hi: "ब्रेडबोर्ड से लाल (+) और काले (-) को मोटर से जोड़ें",
        },
        instruction: {
          en: "From Zone 1 (POWER) via the center breadboard (Zone 3), connect Red (+) to Motor Tab A and Black (-) to Motor Tab B. Notice which way the fan spins!",
          hinglish: "Zone 1 se breadboard ke zariye Red (+) ko Motor Tab A aur Black (-) ko Tab B se jodo. Dekho pankha kis disha mein ghoom raha hai!",
          hi: "ज़ोन 1 से ब्रेडबोर्ड के ज़रिए लाल (+) को मोटर टैब A और काले (-) को टैब B से जोड़ें। देखें पंखा किस दिशा में घूम रहा है!",
        },
        voiceScript: {
          en: "Step 2. Route the Red positive wire through the center breadboard to Motor Tab A and the Black negative wire to Motor Tab B. Battery energy turns into wind energy!",
          hinglish: "स्टेप 2. लाल पॉजिटिव तार को बीच के ब्रेडबोर्ड से मोटर के पहले टर्मिनल और काले नेगेटिव तार को दूसरे टर्मिनल से जोड़ो। बैटरी की ऊर्जा अब हवा की ऊर्जा में बदल रही है!",
          hi: "स्टेप 2. लाल पॉजिटिव तार को बीच के ब्रेडबोर्ड से मोटर के पहले टर्मिनल और काले नेगेटिव तार को दूसरे टर्मिनल से जोड़ें। बैटरी की ऊर्जा अब हवा की ऊर्जा में बदल रही है!",
        },
        dot1: {
          id: "1",
          x: 14,
          y: 38,
          label: {
            en: "Red (+) Power (Zone 1)",
            hinglish: "Red (+) Power (Zone 1)",
            hi: "लाल (+) पावर (ज़ोन 1)",
          },
        },
        dot2: {
          id: "2",
          x: 46,
          y: 50,
          label: {
            en: "Breadboard Bridge (Zone 3)",
            hinglish: "Breadboard Bridge (Zone 3)",
            hi: "ब्रेडबोर्ड ब्रिज (ज़ोन 3)",
          },
        },
      },
      {
        stepNumber: 3,
        zoneHint: {
          en: "4. OUTPUT Polarity Swap (+ ↔ -)",
          hinglish: "4. OUTPUT Polarity Swap (+ ↔ -)",
          hi: "4. आउटपुट ध्रुवता बदलाव (+ ↔ -)",
        },
        title: {
          en: "Swap + and - Wires on Motor to Reverse Spin Direction!",
          hinglish: "+ aur - taar aapas mein badlo — pankha ulta ghoomega!",
          hi: "+ और - तार आपस में बदलें — पंखा उल्टी दिशा में घूमेगा!",
        },
        instruction: {
          en: "Swap the Red (+) and Black (-) wires on the motor tabs in Zone 4. Reversing polarity makes a DC motor spin backwards!",
          hinglish: "Ab Zone 4 mein Red (+) aur Black (-) wire ko motor par ulta kar do. Polarity badalne se fan ulta ghoomne lagta hai!",
          hi: "अब ज़ोन 4 में लाल (+) और काले (-) तार को मोटर पर आपस में पलट दें। ध्रुवता बदलने से पंखा उल्टी दिशा में घूमने लगता है!",
        },
        voiceScript: {
          en: "Step 3. Now swap the Red and Black wires on the motor tabs in Zone 4. Watch how reversing the polarity makes the cooling fan spin in the opposite direction!",
          hinglish: "स्टेप 3. अब ज़ोन 4 में मोटर पर लाल और काले तार को आपस में पलट कर लगाओ। देखो! पोलैरिटी बदलने से कूलिंग फैन उल्टी दिशा में घूमने लगता है।",
          hi: "स्टेप 3. अब ज़ोन 4 में मोटर पर लाल और काले तार को आपस में पलट कर लगाएं। देखें! ध्रुवता बदलने से कूलिंग फैन उल्टी दिशा में घूमने लगता है।",
        },
        dot1: {
          id: "1",
          x: 81,
          y: 56,
          label: {
            en: "Swap Black (-) Here",
            hinglish: "Yahan Black (-) Lagao",
            hi: "यहाँ काला (-) लगाएं",
          },
        },
        dot2: {
          id: "2",
          x: 91,
          y: 56,
          label: {
            en: "Swap Red (+) Here",
            hinglish: "Yahan Red (+) Lagao",
            hi: "यहाँ लाल (+) लगाएं",
          },
        },
      },
    ],
  },
  {
    id: "auto-night-lamp",
    number: 3,
    title: {
      en: "Exp 3: Auto Night-Lamp",
      hinglish: "Exp 3: Auto Night-Lamp",
      hi: "प्रयोग 3: ऑटो नाइट-लैंप",
    },
    concept: {
      en: "Light Sensor (LDR) + BC547 Transistor smart switch",
      hinglish: "Light Sensor (LDR) + BC547 Transistor automatic switch",
      hi: "लाइट सेंसर (LDR) + BC547 ट्रांजिस्टर ऑटोमैटिक स्विच",
    },
    ewasteSource: {
      en: "Old garden solar light LDR + CFL/radio BC547 transistor",
      hinglish: "Purani solar light ka LDR sensor + purane radio ka BC547 transistor",
      hi: "पुरानी सोलर लाइट का एलडीआर सेंसर + रेडियो का BC547 ट्रांजिस्टर",
    },
    parts: [
      {
        en: "LDR (Light Sensor) + 10kΩ Resistor",
        hinglish: "LDR Sensor + 10kΩ Resistor",
        hi: "एलडीआर सेंसर + 10kΩ रेसिस्टर",
      },
      {
        en: "BC547 NPN Transistor (3 legs)",
        hinglish: "BC547 Transistor (3 taangein)",
        hi: "BC547 ट्रांजिस्टर (3 टांगें)",
      },
      {
        en: "LED + 220Ω Resistor + 9V Battery",
        hinglish: "LED + 220Ω Resistor + 9V Battery",
        hi: "एलईडी + 220Ω रेसिस्टर + 9V बैटरी",
      },
    ],
    troubleshootChecklist: [
      {
        en: "Hold BC547 flat face toward you: Left = Collector (C), Middle = Base (B), Right = Emitter (E).",
        hinglish: "BC547 ka flat hissa apni taraf rakho: Left = C, Beech = B (LDR), Right = E (-).",
        hi: "BC547 का समतल हिस्सा अपनी तरफ रखें: बायां = C, बीच = B (LDR), दायां = E (-)।",
      },
      {
        en: "Cover the LDR in Zone 2 completely with your thumb — bright room light keeps the lamp OFF.",
        hinglish: "Zone 2 mein LDR sensor ko haath se poori tarah dhako — roshni mein lamp OFF rehta hai.",
        hi: "ज़ोन 2 में एलडीआर सेंसर को हाथ से पूरी तरह ढकें — रोशनी में लैंप बंद रहता है।",
      },
      {
        en: "Make sure each of the 3 BC547 legs is in a separate column on the center breadboard.",
        hinglish: "Center breadboard par BC547 ki teeno taangein alag-alag columns mein honi chahiye.",
        hi: "बीच के ब्रेडबोर्ड पर BC547 की तीनों पिन अलग-अलग कॉलम में होनी चाहिए।",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        zoneHint: {
          en: "2. INPUT / SENSOR (Top) + 3. BREADBOARD (Center)",
          hinglish: "2. INPUT / SENSOR (Top) + 3. BREADBOARD (Center)",
          hi: "2. इनपुट/सेंसर (ऊपर) + 3. ब्रेडबोर्ड (बीच)",
        },
        title: {
          en: "Place BC547 on Center Breadboard & LDR in Zone 2",
          hinglish: "Center Breadboard par BC547 aur Zone 2 mein LDR lagao",
          hi: "बीच के ब्रेडबोर्ड पर BC547 और ज़ोन 2 में LDR लगाएं",
        },
        instruction: {
          en: "Plug the BC547 transistor (flat side facing you) into 3 separate rows on the center breadboard (Zone 3). Wire the LDR from Zone 2 (INPUT/SENSOR) between the Middle leg (Base) and - rail.",
          hinglish: "Zone 3 ke center breadboard par BC547 transistor (flat side aage) 3 alag columns mein lagao. Zone 2 (INPUT) ke LDR sensor ko beech wali taang (Base) aur - rail ke beech jodo.",
          hi: "ज़ोन 3 के बीच वाले ब्रेडबोर्ड पर BC547 ट्रांजिस्टर (समतल हिस्सा आगे) 3 अलग कॉलम में लगाएं। ज़ोन 2 (इनपुट) के एलडीआर सेंसर को बीच वाली पिन (बेस) और - रेल के बीच जोड़ें।",
        },
        voiceScript: {
          en: "Step 1. Plug the BC547 transistor into three separate columns on the center breadboard. Connect your LDR light sensor from Zone 2 between the middle Base leg and the minus rail.",
          hinglish: "स्टेप 1. बीच के ज़ोन 3 ब्रेडबोर्ड पर बी-सी-547 ट्रांजिस्टर को तीन अलग-अलग पिन में लगाओ। अब ज़ोन 2 के एल-डी-आर लाइट सेंसर को इसकी बीच वाली टांग और माइनस रेल के बीच जोड़ो।",
          hi: "स्टेप 1. बीच के ज़ोन 3 ब्रेडबोर्ड पर बी-सी-547 ट्रांजिस्टर को तीन अलग-अलग पिन में लगाएं। अब ज़ोन 2 के एल-डी-आर लाइट सेंसर को इसकी बीच वाली पिन और माइनस रेल के बीच जोड़ें।",
        },
        dot1: {
          id: "1",
          x: 50,
          y: 21,
          label: {
            en: "LDR Sensor (Zone 2)",
            hinglish: "LDR Sensor (Zone 2)",
            hi: "एलडीआर सेंसर (ज़ोन 2)",
          },
        },
        dot2: {
          id: "2",
          x: 50,
          y: 52,
          label: {
            en: "BC547 on Breadboard",
            hinglish: "Breadboard par BC547",
            hi: "ब्रेडबोर्ड पर BC547",
          },
        },
      },
      {
        stepNumber: 2,
        zoneHint: {
          en: "3. BREADBOARD → 4. OUTPUT (Right)",
          hinglish: "3. BREADBOARD → 4. OUTPUT (Right)",
          hi: "3. ब्रेडबोर्ड → 4. आउटपुट (दाएं)",
        },
        title: {
          en: "Wire 10kΩ Bias Resistor & Night-Lamp LED in Zone 4",
          hinglish: "10kΩ resistor aur Zone 4 ki LED ko BC547 se jodo",
          hi: "10kΩ रेसिस्टर और ज़ोन 4 की एलईडी को BC547 से जोड़ें",
        },
        instruction: {
          en: "Connect a 10kΩ resistor from + rail to Base (middle pin). Wire the Zone 4 LED (-) to Collector (left pin), LED (+) via 220Ω to + rail, and Emitter (right pin) to - rail.",
          hinglish: "10kΩ resistor ko + rail se Base (beech pin) par lagao. Zone 4 ki LED (-) ko Left pin (C) par aur LED (+) ko 220Ω ke saath + rail par jodo. Right pin (E) ko - rail se jodo.",
          hi: "10kΩ रेसिस्टर को + रेल से बेस (बीच पिन) पर लगाएं। ज़ोन 4 की एलईडी (-) को बाईं पिन (C) पर और एलईडी (+) को 220Ω के साथ + रेल पर जोड़ें। दाईं पिन (E) को - रेल से जोड़ें।",
        },
        voiceScript: {
          en: "Step 2. Connect the 10 kilo ohm resistor from the plus rail to the middle Base pin. Wire the Zone 4 LED through a 220 ohm resistor to the left Collector pin, and connect Emitter to minus.",
          hinglish: "स्टेप 2. 10 किलो-ओम रेसिस्टर को प्लस रेल से बीच वाली पिन पर लगाओ। ज़ोन 4 की एल-ई-डी को 220 ओम रेसिस्टर के साथ बाईं पिन से जोड़ो, और दाईं पिन को माइनस रेल से जोड़ो।",
          hi: "स्टेप 2. 10 किलो-ओम रेसिस्टर को प्लस रेल से बीच वाली पिन पर लगाएं। ज़ोन 4 की एल-ई-डी को 220 ओम रेसिस्टर के साथ बाईं पिन से जोड़ें, और दाईं पिन को माइनस रेल से जोड़ें।",
        },
        dot1: {
          id: "1",
          x: 50,
          y: 52,
          label: {
            en: "BC547 Pins (Zone 3)",
            hinglish: "BC547 Pins (Zone 3)",
            hi: "BC547 पिन (ज़ोन 3)",
          },
        },
        dot2: {
          id: "2",
          x: 86,
          y: 45,
          label: {
            en: "Night-Lamp LED (Zone 4)",
            hinglish: "Night-Lamp LED (Zone 4)",
            hi: "नाइट-लैंप एलईडी (ज़ोन 4)",
          },
        },
      },
      {
        stepNumber: 3,
        zoneHint: {
          en: "2. INPUT Darkness Test → 4. OUTPUT Glow",
          hinglish: "2. INPUT Andhera Test → 4. OUTPUT Glow",
          hi: "2. इनपुट अंधेरा जांच → 4. आउटपुट रोशनी",
        },
        title: {
          en: "Cover LDR in Zone 2 — Watch Streetlamp Turn ON!",
          hinglish: "Zone 2 mein LDR dhako — Zone 4 mein Night-Lamp jalega!",
          hi: "ज़ोन 2 में LDR ढकें — ज़ोन 4 में नाइट-लैंप जलेगा!",
        },
        instruction: {
          en: "Cup your hand over the LDR in Zone 2 to block light. In darkness, the BC547 transistor switches ON and lights up the Zone 4 LED automatically!",
          hinglish: "Ab Zone 2 mein LDR sensor ko haath se dhak kar andhera karo. Andhere mein BC547 switch ON ho jata hai aur Zone 4 ki LED apne aap jal uthti hai!",
          hi: "अब ज़ोन 2 में एलडीआर सेंसर को हाथ से ढककर अंधेरा करें। अंधेरे में BC547 स्विच ऑन हो जाता है और ज़ोन 4 की एलईडी अपने आप जल उठती है!",
        },
        voiceScript: {
          en: "Step 3. Cup your hand over the LDR sensor in Zone 2 to block light. Just like a smart street lamp, the LED in Zone 4 turns on automatically in the dark!",
          hinglish: "स्टेप 3. अब ज़ोन 2 में एल-डी-आर सेंसर को अपने हाथ से ढक कर अंधेरा करो। देखो! स्मार्ट स्ट्रीट-लैंप की तरह अंधेरा होते ही ज़ोन 4 की एल-ई-डी अपने आप जल उठेगी!",
          hi: "स्टेप 3. अब ज़ोन 2 में एल-डी-आर सेंसर को अपने हाथ से ढक कर अंधेरा करें। देखें! स्मार्ट स्ट्रीट-लैंप की तरह अंधेरा होते ही ज़ोन 4 की एल-ई-डी अपने आप जल उठेगी!",
        },
        dot1: {
          id: "1",
          x: 50,
          y: 21,
          label: {
            en: "Cover LDR Here (Zone 2)",
            hinglish: "Yahan LDR Dhako (Zone 2)",
            hi: "यहाँ LDR ढकें (ज़ोन 2)",
          },
        },
        dot2: {
          id: "2",
          x: 86,
          y: 45,
          label: {
            en: "Auto LED Glows! (Zone 4)",
            hinglish: "LED Apne Aap Jalegi!",
            hi: "एलईडी अपने आप जलेगी!",
          },
        },
      },
    ],
  },
];
