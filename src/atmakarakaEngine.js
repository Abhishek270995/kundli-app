import { getDivisionalSignIndex } from "./vedicComprehensiveEngine.js";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * JAIMINI ATMAKARAKA & CHARA KARAKA ENGINE
 * ─────────────────────────────────────────────────────────────────────────────
 * Computes:
 * 1. Both 7-Planet Classical (Parashari / K.N. Rao: Sun through Saturn) AND
 *    8-Planet Jaimini (including Rahu via 30° - degInSign reverse rule) Chara Karakas.
 * 2. Karakamsa Lagna (D9 Navamsa sign occupied by the Atmakaraka).
 * 3. Ishta Devata Indicator (12th house from Karakamsa in D9 Navamsa).
 * 4. Comprehensive bilingual guidance (English & Hindi):
 *    - Core Soul Archetype & Meaning
 *    - Past-Life Desire & Karmic Lesson (Ego Trap)
 *    - How to Live Based on Your Atmakaraka (Daily Code of Conduct & Lifestyle)
 *    - Specific Duties ("What You Need to Do") & Taboos ("What to Avoid")
 *    - Tailored Authentic Vedic Remedies (Mantras, Seva/Charity, Character Tapasya)
 */

const SIGNS_META = [
  { name: "Aries", sanskrit: "Mesha", nameHi: "मेष", lord: "Mars", lordHi: "मंगल", elementEn: "Fire", elementHi: "अग्नि" },
  { name: "Taurus", sanskrit: "Vrishabha", nameHi: "वृषभ", lord: "Venus", lordHi: "शुक्र", elementEn: "Earth", elementHi: "पृथ्वी" },
  { name: "Gemini", sanskrit: "Mithuna", nameHi: "मिथुन", lord: "Mercury", lordHi: "बुध", elementEn: "Air", elementHi: "वायु" },
  { name: "Cancer", sanskrit: "Karka", nameHi: "कर्क", lord: "Moon", lordHi: "चंद्र", elementEn: "Water", elementHi: "जल" },
  { name: "Leo", sanskrit: "Simha", nameHi: "सिंह", lord: "Sun", lordHi: "सूर्य", elementEn: "Fire", elementHi: "अग्नि" },
  { name: "Virgo", sanskrit: "Kanya", nameHi: "कन्या", lord: "Mercury", lordHi: "बुध", elementEn: "Earth", elementHi: "पृथ्वी" },
  { name: "Libra", sanskrit: "Tula", nameHi: "तुला", lord: "Venus", lordHi: "शुक्र", elementEn: "Air", elementHi: "वायु" },
  { name: "Scorpio", sanskrit: "Vrishchika", nameHi: "वृश्चिक", lord: "Mars", lordHi: "मंगल", elementEn: "Water", elementHi: "जल" },
  { name: "Sagittarius", sanskrit: "Dhanu", nameHi: "धनु", lord: "Jupiter", lordHi: "बृहस्पति", elementEn: "Fire", elementHi: "अग्नि" },
  { name: "Capricorn", sanskrit: "Makara", nameHi: "मकर", lord: "Saturn", lordHi: "शनि", elementEn: "Earth", elementHi: "पृथ्वी" },
  { name: "Aquarius", sanskrit: "Kumbha", nameHi: "कुंभ", lord: "Saturn", lordHi: "शनि", elementEn: "Air", elementHi: "वायु" },
  { name: "Pisces", sanskrit: "Meena", nameHi: "मीन", lord: "Jupiter", lordHi: "बृहस्पति", elementEn: "Water", elementHi: "जल" }
];

const PLANET_NAMES_HI = {
  Sun: "सूर्य (Surya)",
  Moon: "चंद्र (Chandra)",
  Mars: "मंगल (Mangal)",
  Mercury: "बुध (Budha)",
  Jupiter: "बृहस्पति (Guru)",
  Venus: "शुक्र (Shukra)",
  Saturn: "शनि (Shani)",
  Rahu: "राहु (Rahu)",
  Ketu: "केतु (Ketu)"
};

const CHARA_KARAKA_ROLES_7 = [
  { code: "AK", nameEn: "Atmakaraka", nameHi: "आत्मकारक", roleEn: "King of the Soul — Life Purpose & Karmic Lessons", roleHi: "आत्मा के राजा — जीवन का परम उद्देश्य व कर्म शिक्षा", icon: "👑" },
  { code: "AmK", nameEn: "Amatyakaraka", nameHi: "अमात्यकारक", roleEn: "Minister — Career, Intellect & Wealth", roleHi: "मंत्री — करियर, आजीविका व वित्तीय मार्गदर्शन", icon: "💼" },
  { code: "BK", nameEn: "Bhratrikaraka", nameHi: "भ्रातृकारक", roleEn: "Courage, Gurus, Mentors & Siblings", roleHi: "पराक्रम, गुरुजन, मार्गदर्शक व सहोदर", icon: "📜" },
  { code: "MK", nameEn: "Matrikaraka", nameHi: "मातृकारक", roleEn: "Mother, Home Sanctuary & Emotional Peace", roleHi: "माता, गृह सुख, भूमि व मानसिक शांति", icon: "🏡" },
  { code: "PK", nameEn: "Putrakaraka", nameHi: "पुत्रकारक", roleEn: "Children, Creative Wisdom & Purva Punya", roleHi: "संतान, सृजनशीलता, बुद्धि व पूर्व पुण्य", icon: "🎨" },
  { code: "GK", nameEn: "Gnatikaraka", nameHi: "ज्ञातिकारक", roleEn: "Obstacles, Competition, Healing & Discipline", roleHi: "रोग, शत्रु, परीक्षाएं व संघर्ष से उत्कर्ष", icon: "⚔️" },
  { code: "DK", nameEn: "Darakaraka", nameHi: "दारकारक", roleEn: "Spouse, Marriage & Deep Partnerships", roleHi: "जीवनसाथी, विवाह व दीर्घकालिक साझेदारी", icon: "💑" }
];

const CHARA_KARAKA_ROLES_8 = [
  CHARA_KARAKA_ROLES_7[0],
  CHARA_KARAKA_ROLES_7[1],
  CHARA_KARAKA_ROLES_7[2],
  CHARA_KARAKA_ROLES_7[3],
  { code: "PiK", nameEn: "Pitrikaraka", nameHi: "पितृकारक", roleEn: "Father, Lineage & Ancestral Blessings", roleHi: "पिता, वंश परंपरा व पूर्वजों का आशीर्वाद", icon: "🏛️" },
  CHARA_KARAKA_ROLES_7[4],
  CHARA_KARAKA_ROLES_7[5],
  CHARA_KARAKA_ROLES_7[6]
];

export const ATMAKARAKA_PROFILES = {
  Sun: {
    planet: "Sun",
    planetHi: "सूर्य",
    symbol: "☉",
    color: "#FBBF24",
    archetypeEn: "The Sovereign Soul — Mastering Humility & Authentic Dharma",
    archetypeHi: "तेजस्वी आत्म-सम्राट — अहंकार त्याग व सच्चे धर्म का नेतृत्व",
    soulMeaningEn:
      "With Surya (Sun) as your Atmakaraka, your soul has incarnated to understand true inner sovereignty versus borrowed ego. You carry a deep past-life familiarity with authority, administration, and visibility. In this lifetime, cosmic circumstances test your pride so you can graduate from seeking applause to becoming a selfless, radiant protector of truth.",
    soulMeaningHi:
      "आपकी कुंडली में सूर्य का आत्मकारक होना दर्शाता है कि आपकी आत्मा इस जन्म में 'सच्चे आत्म-तेज' और 'बाह्य अहंकार' के अंतर को समझने आई है। पूर्वजन्म से ही आप में नेतृत्व, सत्ता व प्रतिष्ठा के संस्कार रहे हैं। इस जीवन में परिस्थितियां आपके स्वाभिमान की परीक्षा लेकर आपको एक निस्वार्थ, सत्यनिष्ठ और करुणामय मार्गदर्शक बनाती हैं।",
    karmicLessonEn:
      "Letting go of arrogance, stubborn pride, and the need to dominate every room. True leadership is measured by how fiercely you empower others, not by how loudly you command.",
    karmicLessonHi:
      "अहंकार, जिद और हर स्थान पर श्रेष्ठ दिखने की चाह का त्याग करना। सच्चा राजा वही है जो विनम्र रहकर दूसरों को शक्ति व सम्मान प्रदान करे।",
    howToLiveEn: [
      "Practice Radical Humility: Credit your team, seniors, and family openly when victories arrive; take accountability privately when errors occur.",
      "Honor Father & Elders: Maintain deep respect and active care for your father, mentors, and righteous leaders—solar grace flows directly through paternal lineage.",
      "Lead with Dharma, Not Ego: Accept visible leadership and public responsibilities, but always ask 'What serves the highest good?' rather than 'What inflates my status?'",
      "Rise with the Sun: Align your biological clock with sunrise; early morning clarity anchors your vitality and dissolves mental restlessness."
    ],
    howToLiveHi: [
      "विनम्रता का अभ्यास: सफलता का श्रेय अपने सहयोगियों व परिवार को दें, और असफलता की जिम्मेदारी स्वयं स्वीकारें—यही सूर्य आत्मकारक का सर्वोच्च सूत्र है।",
      "पिता व वरिष्ठों का सम्मान: पिता, गुरुजन एवं समाज के वरिष्ठों का आदर व सेवा करें; आपके जीवन का भाग्योदय पितातुल्य आशीर्वाद से ही जुड़ा है।",
      "अहंकार रहित नेतृत्व: उत्तरदायित्व लेने से न हिचकिचाएं, परंतु अपने पद या ज्ञान का प्रदर्शन कर दूसरों को नीचा कभी न दिखाएं।",
      "सूर्योदय के साथ जागरण: प्रातः सूर्य के साथ उठने की दिनचर्या आपके आत्मबल, स्वास्थ्य व निर्णय क्षमता को अजेय बनाती है।"
    ],
    avoidListEn: [
      "Never disrespect your father, gurus, or lawful authority out of stubborn pride.",
      "Avoid boasting, seeking constant validation, or holding grudges when overlooked."
    ],
    avoidListHi: [
      "हठ या अभिमान में आकर पिता, गुरु या वरिष्ठों का अनादर कभी न करें।",
      "झूठी प्रशंसा के मोह, आत्म-श्लाघा (डींग हांकने) और दूसरों से ईर्ष्या से दूर रहें।"
    ],
    remediesEn: [
      { title: "Daily Surya Arghya", desc: "Offer fresh water in a copper vessel mixed with a pinch of red sandalwood/kumkum to the rising Sun every morning." },
      { title: "Sacred Mantra & Stotra", desc: "Chant the Gayatri Mantra 11 or 108 times daily, or recite Aditya Hridayam on Sundays." },
      { title: "Karmic Seva (Sunday)", desc: "Donate wheat, jaggery, or copper items on Sundays, and serve food silently without seeking public praise." },
      { title: "Character Tapasya (Core Remedy)", desc: "Speak strictly the truth, protect the dignity of subordinates, and practice 5 minutes of ego-dissolving gratitude nightly." }
    ],
    remediesHi: [
      { title: "नित्य सूर्य अर्घ्य", desc: "प्रतिदिन प्रातः तांबे के पात्र में जल, लाल चंदन व अक्षत डालकर उगते सूर्य को अर्घ्य दें।" },
      { title: "मंत्र व स्तोत्र साधना", desc: "गायत्री मंत्र का नित्य ११ या १०८ बार जप करें तथा रविवार को आदित्य हृदय स्तोत्र का पाठ करें।" },
      { title: "रविवार दान व निष्काम सेवा", desc: "रविवार को गेहूं, गुड़ या तांबे का दान गुप्त रूप से करें (बिना किसी दिखावे या प्रचार के)।" },
      { title: "चरित्र तपस्या (सर्वोच्च उपाय)", desc: "सत्यनिष्ठ रहें, अपने अधीनस्थों के सम्मान की रक्षा करें और रात्रि में दिनभर के अहंकार के लिए क्षमा-प्रार्थना करें।" }
    ],
    deityEn: "Lord Shiva / Surya Narayana / Sri Rama",
    deityHi: "भगवान सूर्यनारायण, प्रभु श्रीराम एवं भगवान शिव"
  },

  Moon: {
    planet: "Moon",
    planetHi: "चंद्र",
    symbol: "☽",
    color: "#E2E8F0",
    archetypeEn: "The Compassionate Healer — Mastering Emotional Equilibrium",
    archetypeHi: "करुणामय संवेदक — भावनात्मक संतुलन व निःस्वार्थ प्रेम का साधक",
    soulMeaningEn:
      "With Chandra (Moon) as your Atmakaraka, your soul's deepest curriculum revolves around the mind (Manas), emotional resilience, and unconditional compassion. You feel the world intensely and possess a rare healing presence. Life teaches you to cultivate an unshakeable inner sanctuary so your peace does not rise and fall like lunar tides based on others' approval.",
    soulMeaningHi:
      "चंद्रमा के आत्मकारक होने का अर्थ है कि आपकी आत्मा की मुख्य यात्रा मन, संवेदना, मातृत्व और करुणा से जुड़ी है। आप दूसरों के दुःख को गहराई से महसूस करते हैं और स्वाभाविक रूप से एक मरहम लगाने वाले (Healer) व्यक्तित्व हैं। जीवन आपको यह सिखाता है कि बाहरी परिस्थितियों या लोगों के व्यवहार के बावजूद अपने मन को शांत व स्थिर कैसे रखा जाए।",
    karmicLessonEn:
      "Transcending emotional reactivity, hypersensitivity, mood swings, and attachment to past hurts. Moving from needy emotional seeking to abundant, serene nurturing.",
    karmicLessonHi:
      "अति-भावुकता, मूड स्विंग्स, पुरानी कड़वी यादों से चिपके रहने और दूसरों से निरंतर भावनात्मक सहारे की अपेक्षा से मुक्त होना।",
    howToLiveEn: [
      "Anchor Your Inner Sanctuary: Practice daily stillness before reacting to distressing news or relationship friction—respond from calm wisdom, not fleeting emotion.",
      "Honor Mother & Maternal Lineage: Nurture a loving, forgiving bond with your mother and maternal elders; protect and respect women across every sphere.",
      "Channel Empathy into Service: Use your profound intuition in counseling, healing, hospitality, community building, or nurturing your family peacefully.",
      "Harmonize with Water & Night Cycles: Stay well hydrated, keep your sleeping space clutter-free and cool, and wind down peacefully before midnight."
    ],
    howToLiveHi: [
      "भावनात्मक स्थिरता का अभ्यास: किसी भी अप्रिय स्थिति पर तुरंत प्रतिक्रिया देने से बचें; गहरी सांस लें और शांत मन से निर्णय लें।",
      "माता व मातृशक्ति का सम्मान: अपनी माता की सेवा व आशीर्वाद को सर्वोच्च प्राथमिकता दें तथा सभी महिलाओं के प्रति आदरभाव रखें।",
      "करुणा को सेवा में बदलें: आपकी संवेदनशीलता आपकी शक्ति है—इसे परिवार की देखभाल, परामर्श, चिकित्सा, कला या जनसेवा में लगाएं।",
      "जल व शयन अनुशासन: पर्याप्त शुद्ध जल पिएं, रात्रि में समय पर सोएं और चंद्र दर्शन या ध्यान द्वारा मन को शीतल रखें।"
    ],
    avoidListEn: [
      "Never neglect your emotional hygiene through chronic rumination, guilt, or nocturnal anxiety.",
      "Avoid manipulative emotional guilt-tripping or wasting clean water carelessly."
    ],
    avoidListHi: [
      "पुराने दुखों को बार-बार सोचकर स्वयं को मानसिक रूप से कमजोर न करें।",
      "जल की बर्बादी न करें और किसी को भावनात्मक रूप से ब्लैकमेल करने से बचें।"
    ],
    remediesEn: [
      { title: "Someshwara Shiva Worship", desc: "Offer raw milk and pure water on a Shiva Lingam on Mondays while chanting 'Om Namah Shivaya'." },
      { title: "Sacred Silver Hydration", desc: "Drink water from a clean silver tumbler or keep a small silver square in your pocket to stabilize lunar fluctuations." },
      { title: "Maternal & White Charity", desc: "Donate rice, milk, kheer, or white garments on Mondays or Purnima (Full Moon) to needy mothers and children." },
      { title: "Emotional Tapasya (Core Remedy)", desc: "Meditate silently for 10 minutes at dusk watching your breath; consciously forgive one past hurt each week." }
    ],
    remediesHi: [
      { title: "सोमवार शिव अभिषेक", desc: "प्रत्येक सोमवार को शिवलिंग पर कच्चा दूध व शुद्ध जल अर्पित करें और 'ॐ नमः शिवाय' का १०८ बार जप करें।" },
      { title: "चांदी व चंद्र ऊर्जा संतुलन", desc: "चांदी के गिलास में जल पीने की आदत डालें अथवा पूर्णिमा की चांदनी में १० मिनट शांत ध्यान करें।" },
      { title: "शुभ सोमवार दान", desc: "सोमवार या पूर्णिमा को चावल, दूध, खीर या सफेद वस्त्र का जरूरतमंद माताओं या बच्चों को दान करें।" },
      { title: "मानसिक तपस्या (सर्वोच्च उपाय)", desc: "प्रत्येक सायंकाल १० मिनट प्राणायाम करें और अनावश्यक चिंता व मन की चंचलता को शांत रखने का संकल्प लें।" }
    ],
    deityEn: "Goddess Gauri / Lord Shiva / Sri Krishna",
    deityHi: "माता गौरी (पार्वती), भगवान शिव एवं श्रीकृष्ण"
  },

  Mars: {
    planet: "Mars",
    planetHi: "मंगल",
    symbol: "♂",
    color: "#F87171",
    archetypeEn: "The Dharmic Warrior — Mastering Ahimsa, Patience & Sacred Courage",
    archetypeHi: "धर्म-योद्धा — अहिंसा, धैर्य व न्यायपूर्ण पराक्रम का साधक",
    soulMeaningEn:
      "With Mangala (Mars) as your Atmakaraka, your soul carries fierce warrior vitality, protective fire, and raw willpower. Yet your supreme spiritual lesson is Brahmacharya & Ahimsa—learning to conquer your own anger, impatience, and combative impulses rather than battling the outer world. You are destined to be a fearless guardian of the vulnerable.",
    soulMeaningHi:
      "मंगल के आत्मकारक होने का अर्थ है कि आपकी आत्मा में असीम ऊर्जा, निर्भीकता, शौर्य और अन्याय के विरुद्ध खड़े होने का तेज है। परंतु इस जन्म की आपकी सबसे बड़ी परीक्षा 'अहिंसा व क्रोध पर विजय' है। ब्रह्मांड आपको सिखाता है कि बाहर के शत्रुओं से लड़ने के बजाय अपने भीतर के आवेश, जल्दबाजी और कटुता को जीतकर शक्ति को रचनात्मक निर्माण में लगाएं।",
    karmicLessonEn:
      "Transforming explosive anger, harsh speech, and impulsive recklessness into disciplined, patient courage and non-violent protection.",
    karmicLessonHi:
      "तत्काल आने वाले क्रोध, तीखी वाणी, उतावलेपन और टकराव की प्रवृत्ति को संयम, धैर्य व सृजनात्मक पराक्रम में रूपांतरित करना।",
    howToLiveEn: [
      "Master Non-Violence in Speech & Action: Pause 10 seconds before replying when provoked. Never bully, humiliate, or strike someone weaker than you.",
      "Channel Fire Daily: Engage in rigorous physical exercise, yoga, running, or athletics daily so Martian heat fuels vitality instead of domestic arguments.",
      "Protect & Stand for Justice: Use your fearless resolve to defend ethical causes, uplift siblings, and build tangible infrastructure or solutions.",
      "Respect Land & Soldiers: Honor blood relatives (especially younger brothers), defense personnel, and treat Mother Earth with care."
    ],
    howToLiveHi: [
      "वाणी व कर्म में अहिंसा: क्रोध आने पर तुरंत जवाब देने के बजाय १० सेकंड रुकें; कभी भी कमजोर व्यक्ति या पशु पर बल प्रयोग न करें।",
      "ऊर्जा का शारीरिक उपयोग: प्रतिदिन व्यायाम, योग, दौड़ या खेलकूद अनिवार्य रूप से करें ताकि मंगल की ऊर्जा विवादों में नहीं बल्कि स्वास्थ्य व निर्माण में लगे।",
      "निर्बलों की रक्षा व न्याय: अपने साहस का प्रयोग सत्य की रक्षा, छोटे भाई-बहनों के सहयोग और जमीनी परियोजनाओं के निर्माण में करें।",
      "रक्त व भूमि का सम्मान: नियमित रक्तदान अथवा सैनिकों/सुरक्षाकर्मियों का सम्मान करना मंगल की शक्ति को शुभ बनाता है।"
    ],
    avoidListEn: [
      "Never resort to physical violence, road rage, or vindictive litigation over petty ego clashes.",
      "Avoid cruel speech toward younger siblings, spouse, or animals."
    ],
    avoidListHi: [
      "झगड़े, वाहन चलाते समय आक्रोश (Road Rage) या अनावश्यक मुकदमों में कभी न उलझें।",
      "छोटे भाई-बहनों, जीवनसाथी या मूक पशुओं के प्रति कठोर या हिंसक व्यवहार कदापि न करें।"
    ],
    remediesEn: [
      { title: "Lord Hanuman & Kartikeya Devotion", desc: "Recite the Hanuman Chalisa daily and visit a Hanuman temple on Tuesdays for mental poise and protective strength." },
      { title: "Mangal Beej Mantra & Fasting", desc: "Chant 'Om Angarakaya Namah' 108 times on Tuesdays; observe light sattvic meals avoiding excess spice and anger." },
      { title: "Red Lentils & Blood Seva", desc: "Donate masoor dal (red lentils), jaggery, or sweet boondi on Tuesdays; consider voluntary blood donation when healthy." },
      { title: "Patience Tapasya (Core Remedy)", desc: "Adopt a strict vow of non-anger for 21 consecutive days; treat every test of patience as a sacred spiritual duel you win by staying calm." }
    ],
    remediesHi: [
      { title: "श्री हनुमान व कार्तिकेय उपासना", desc: "प्रतिदिन हनुमान चालीसा का पाठ करें और मंगलवार को श्री हनुमान जी के दर्शन कर शांत बुद्धि की प्रार्थना करें।" },
      { title: "मंगल मंत्र व सात्विक आहार", desc: "मंगलवार को 'ॐ अं अंगारकाय नमः' का १०८ बार जप करें; अत्यधिक मिर्च-मसाले व तामसिक आहार से बचें।" },
      { title: "मंगलवार दान व सेवा", desc: "मंगलवार को लाल मसूर की दाल, गुड़, तांबा या बूंदी के लड्डू गरीबों या श्रमिकों को बांटें।" },
      { title: "धैर्य तपस्या (सर्वोच्च उपाय)", desc: "क्रोध न करने और किसी का दिल न दुखाने का २१ दिन का संकल्प लें—जब भी आवेश आए, शांत रहकर उस परीक्षा को जीतें।" }
    ],
    deityEn: "Lord Hanuman / Lord Narasimha / Lord Kartikeya",
    deityHi: "श्री हनुमान जी, भगवान नृसिंह एवं भगवान कार्तिकेय"
  },

  Mercury: {
    planet: "Mercury",
    planetHi: "बुध",
    symbol: "☿",
    color: "#34D399",
    archetypeEn: "The Truth-Speaker — Mastering Satya (Truth) & Discernment",
    archetypeHi: "सत्य-साधक — वाणी की पवित्रता, विवेक व निष्कपट बुद्धि का स्वामी",
    soulMeaningEn:
      "With Budha (Mercury) as your Atmakaraka, your soul is deeply focused on intellect, communication, commerce, and discernment. Because Mercury is supremely agile and clever, your karmic test is Satya (Absolute Truthfulness). Life challenges you to use your sharp wit to clarify, educate, and heal—never to manipulate, gossip, or spin half-truths.",
    soulMeaningHi:
      "बुध के आत्मकारक होने का अर्थ है कि आपकी आत्मा की साधना बुद्धि, वाणी, लेखन, व्यापार और विवेक से जुड़ी है। आप अत्यंत कुशाग्र, तार्किक व बहुमुखी प्रतिभा के धनी हैं। इस जन्म में आपकी मुख्य परीक्षा 'सत्यनिष्ठा (Satya)' की है—अपनी चतुर बुद्धि का प्रयोग किसी को भ्रमित करने, गपशप या छल के लिए नहीं, बल्कि ज्ञान, संवाद व सत्य की स्थापना के लिए करना।",
    karmicLessonEn:
      "Eliminating white lies, manipulative wordplay, nervous over-analysis, and intellectual cynicism. Aligning speech strictly with truth and kindness.",
    karmicLessonHi:
      "छोटे-छोटे झूठ, वाक्छल (शब्दों के जाल), अति-विश्लेषण की चिंता और निंदा/चुगली से पूरी तरह दूर रहना; वाणी को सत्य व मधुर बनाना।",
    howToLiveEn: [
      "Practice Vachas-Tapasya (Austerity of Speech): Keep every promise you utter; speak truthfully, pleasantly, and constructively without gossip or sarcasm.",
      "Share Knowledge Ethically: Teach, write, mentor students, or conduct business with crystal-clear transparency and spotless accounting.",
      "Quiet the Overthinking Mind: Balance relentless analytical thinking with daily breathwork (Pranayama) and time in green nature.",
      "Honor Students & Maternal Relatives: Support children's education and maintain warm goodwill with sisters, daughters, and maternal aunts/uncles."
    ],
    howToLiveHi: [
      "वाक्-तपस्या (सत्य वचन): जो कहें, उसे निभाएं। व्यर्थ की निंदा, चुगली, कठोर व्यंग्य और बनावटी बातों से बचें।",
      "निष्कपट व्यापार व शिक्षा: अपने व्यवसाय, लेन-देन और लेखन में पूर्ण पारदर्शिता रखें; विद्यार्थियों व ज्ञान के साधकों का मार्गदर्शन करें।",
      "मस्तिष्क को विश्राम दें: हर समय हिसाब-किताब या अति-चिंतन में डूबे रहने के बजाय नित्य प्राणायाम व हरे-भरे प्रकृति क्षेत्र में समय बिताएं।",
      "कन्या व गुरु सम्मान: बहन, बेटी, बुआ व छोटे बच्चों का स्नेहपूर्वक सम्मान करें तथा शिक्षा में गरीब बच्चों की सहायता करें।"
    ],
    avoidListEn: [
      "Never forge words, spread rumors, break verbal commitments, or exploit loopholes to cheat business partners.",
      "Avoid ridiculing people who think or learn more slowly than you."
    ],
    avoidListHi: [
      "अफवाह फैलाने, झूठी गवाही देने, वचन भंग करने या चालाकी से किसी को ठगने का प्रयास कभी न करें।",
      "कम शिक्षित या धीरे समझने वाले लोगों का मज़ाक न उड़ाएं।"
    ],
    remediesEn: [
      { title: "Lord Vishnu & Ganesha Worship", desc: "Chant Vishnu Sahasranama or 'Om Namo Bhagavate Vasudevaya' daily; offer 21 Durva grass blades to Lord Ganesha on Wednesdays." },
      { title: "Feed Cows & Birds (Wednesday)", desc: "Feed fresh green spinach, green grass, or soaked whole green moong to cows on Wednesdays." },
      { title: "Sacred Educational Charity", desc: "Donate books, notebooks, or sponsor school fees for underprivileged students to purify Mercurial intellect." },
      { title: "Truthfulness Vow (Core Remedy)", desc: "Practice conscious truth for 40 days—even when silence is needed, refuse uttering falsehoods or unkind gossip." }
    ],
    remediesHi: [
      { title: "श्री विष्णु व गणेश आराधना", desc: "नित्य विष्णु सहस्रनाम या 'ॐ नमो भगवते वासुदेवाय' का पाठ करें; बुधवार को गणेश जी को २१ दूर्वा अर्पित करें।" },
      { title: "गौ-सेवा व हरित दान", desc: "बुधवार को गाय को हरी पालक, हरा चारा अथवा भीगी हुई हरी मूंग की दाल खिलाएं।" },
      { title: "विद्या दान", desc: "निर्धन विद्यार्थियों को पुस्तकें, कॉपी-कलम दान करें; यह बुध आत्मकारक को अत्यंत बल प्रदान करता है।" },
      { title: "सत्य व्रत (सर्वोच्च उपाय)", desc: "४० दिन तक पूर्ण सत्य बोलने व किसी की बुराई न करने का नियम लें—वाणी की शुद्धि ही बुध की परम सिद्धि है।" }
    ],
    deityEn: "Lord Vishnu / Sri Krishna / Lord Ganesha",
    deityHi: "भगवान श्री विष्णु, श्रीकृष्ण एवं प्रथम पूज्य श्री गणेश"
  },

  Jupiter: {
    planet: "Jupiter",
    planetHi: "बृहस्पति",
    symbol: "♃",
    color: "#F59E0B",
    archetypeEn: "The Wise Preceptor — Honoring Dharma, Gurus & Sacred Wisdom",
    archetypeHi: "धर्म-आचार्य — गुरु सम्मान, सात्विक ज्ञान व संतान-कल्याण का पथ",
    soulMeaningEn:
      "With Devaguru Brihaspati (Jupiter) as your Atmakaraka, your soul is blessed with philosophical grace, expansive vision, and innate dharmic wisdom. Yet Jupiter tests your integrity around righteousness—warning against self-righteous dogmatism, patronizing pride, or breaking moral trust. You are here to embody lived wisdom, mentor generously, and uplift families and society.",
    soulMeaningHi:
      "देवगुरु बृहस्पति के आत्मकारक होने का अर्थ है कि आपकी आत्मा उच्च ज्ञान, धर्म, न्याय, गुरुकृपा और परोपकार के महान संस्कार लेकर आई है। हालांकि, जीवन आपकी परीक्षा इस बात में लेता है कि क्या आप ज्ञान का अहंकार (कट्टरता या उपदेशात्मक घमंड) तो नहीं कर रहे। आपका उद्देश्य स्वयं सीखते हुए समाज, परिवार व संतान को धर्म और विवेक का प्रकाश देना है।",
    karmicLessonEn:
      "Replacing intellectual superiority, moralizing arrogance, and blind over-optimism with humble lifelong learning and practical compassion.",
    karmicLessonHi:
      "ज्ञान के अहंकार, कट्टरता, दूसरों पर अपने नियम थोपने और बिना विचारे अति-आत्मविश्वास को विनम्रता व व्यावहारिक विवेक में बदलना।",
    howToLiveEn: [
      "Remain a Lifelong Disciple: Respect teachers, parents, mentors, and genuine spiritual guides unconditionally; never mock sacred traditions or elders.",
      "Practice Dharmic Prosperity: Conduct career and financial matters with spotless ethics—never accept tainted wealth or betray someone who trusts your advice.",
      "Nurture Progeny & Youth: Treat children, younger colleagues, and students with patience, encouragement, and moral steadiness.",
      "Balance Wisdom with Action: Do not remain lost in abstract philosophy; translate noble ideals into concrete charitable deeds."
    ],
    howToLiveHi: [
      "आजीवन शिष्य भाव रखें: माता-पिता, शिक्षकों, बुजुर्गों और सच्चे गुरुओं का सदैव आदर करें; धार्मिक व आध्यात्मिक परंपराओं का कभी उपहास न करें।",
      "नैतिक धनार्जन: अपनी आय और परामर्श में सदैव धर्म व ईमानदारी का पालन करें—किसी के विश्वास के साथ कभी विश्वासघात न करें।",
      "संतान व युवाओं का मार्गदर्शन: संतान, विद्यार्थियों और कनिष्ठों के प्रति स्नेह, धैर्य और सही दिशा-निर्देश देने का दायित्व निभाएं।",
      "सिद्धांतों को व्यवहार में उतारें: केवल बड़ी-बड़ी बातें या उपदेश देने के बजाय स्वयं के आचरण से दूसरों के लिए आदर्श बनें।"
    ],
    avoidListEn: [
      "Never insult a guru, elder, or teacher, and never issue hypocritical advice you do not follow yourself.",
      "Avoid reckless financial extravagance or making promises you lack resources to fulfill."
    ],
    avoidListHi: [
      "गुरुजनों, ब्राह्मणों, बुजुर्गों या माता-पिता का अपमान कदापि न करें और स्वयं आचरण किए बिना दूसरों को उपदेश न दें।",
      "झूठे आश्वासन देने या दिखावे के लिए सीमा से बाहर खर्च करने से बचें।"
    ],
    remediesEn: [
      { title: "Guru & Dakshinamurthy Worship", desc: "Worship Lord Vishnu, Sada Shiva, or Brihaspati on Thursdays; chant 'Om Gram Greem Groum Sah Gurave Namah'." },
      { title: "Yellow Charity & Banana Tree", desc: "Donate yellow chana dal, turmeric, saffron, or bananas on Thursdays; water a Peepal or Banana tree respectfully." },
      { title: "Mentorship & Elder Seva", desc: "Serve elderly scholars, contribute to spiritual/educational institutions, and touch elders' feet daily." },
      { title: "Ethical Integrity Tapasya (Core Remedy)", desc: "Speak without condescension, keep every ethical vow strictly, and donate a fixed modest share of income toward noble learning." }
    ],
    remediesHi: [
      { title: "गुरु व श्रीहरि आराधना", desc: "गुरुवार को भगवान विष्णु, भगवान शिव अथवा देवगुरु बृहस्पति की पूजा करें और 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः' का जप करें।" },
      { title: "गुरुवार पीत दान", desc: "गुरुवार को चने की दाल, हल्दी, केसर, केले या पीले वस्त्र का दान करें तथा केले/पीपल वृक्ष को जल अर्पित करें।" },
      { title: "वृद्ध व गुरु सेवा", desc: "शिक्षकों, बुजुर्गों व जरूरतमंद छात्रों की सेवा करें; नित्य प्रातः माता-पिता व गुरुजनों को प्रणाम करें।" },
      { title: "सदाचार तपस्या (सर्वोच्च उपाय)", desc: "धर्म के मार्ग पर अडिग रहें, अपनी आय का एक छोटा अंश शिक्षा या परमार्थ कार्य में अवश्य लगाएं।" }
    ],
    deityEn: "Lord Dakshinamurthy / Lord Shiva / Lord Vishnu",
    deityHi: "भगवान दक्षिणामूर्ति (शिव), श्रीहरि विष्णु एवं देवगुरु बृहस्पति"
  },

  Venus: {
    planet: "Venus",
    planetHi: "शुक्र",
    symbol: "♀",
    color: "#F472B6",
    archetypeEn: "The Sacred Lover — Mastering Purity, Fidelity & Unconditional Love",
    archetypeHi: "पवित्र प्रेम व सृजन का साधक — संयम, निष्ठा व आध्यात्मिक सौंदर्य",
    soulMeaningEn:
      "With Shukra (Venus) as your Atmakaraka, your soul is deeply attuned to love, harmony, beauty, and abundance. Yet Venus brings your toughest spiritual test through attachment, sensory indulgence, and romantic illusions. Your soul is learning to elevate worldly attraction into sacred loyalty, artistic devotion, and pure unconditional love without possessiveness.",
    soulMeaningHi:
      "शुक्र के आत्मकारक होने का अर्थ है कि आपकी आत्मा प्रेम, सौंदर्य, कला, वैवाहिक सद्भाव और समृद्धि के सूक्ष्म अनुभव के लिए आई है। हालांकि, शुक्र आपकी परीक्षा भौतिक आकर्षण, विलासिता और संबंधों के प्रति अत्यधिक आसक्ति से लेते हैं। आपका आध्यात्मिक लक्ष्य वासना या स्वार्थ से ऊपर उठकर निस्वार्थ प्रेम, चारित्रिक पवित्रता और रचनात्मक सौंदर्य को सिद्ध करना है।",
    karmicLessonEn:
      "Distinguishing true soulful love from fleeting infatuation; practicing sexual/relational fidelity, moderation in luxury, and self-worth beyond external charm.",
    karmicLessonHi:
      "सच्चे आत्मिक प्रेम और क्षणिक आकर्षण में अंतर समझना; दांपत्य निष्ठा, इंद्रिय संयम और बाहरी दिखावे से ऊपर आत्म-सम्मान विकसित करना।",
    howToLiveEn: [
      "Honor Fidelity & Relational Purity: Treat your spouse or partner with deep equality, faithfulness, and gentle reverence—never exploit affection for selfish gain.",
      "Elevate Desire into Creative Art: Channel Venusian passion into music, design, aesthetics, gracious hospitality, and beautifying your home sanctuary.",
      "Practice Graceful Moderation: Enjoy life's comforts gratefully, yet avoid becoming enslaved to luxury, vanity, or wasteful spending.",
      "Revere the Divine Feminine: Always speak and act respectfully toward women, spouses, and partners; nurture harmony rather than vanity."
    ],
    howToLiveHi: [
      "रिश्तों में पवित्रता व निष्ठा: जीवनसाथी व प्रेम संबंधों में पूर्ण ईमानदारी, मर्यादा व सम्मान बनाए रखें; किसी की भावनाओं से खिलवाड़ न करें।",
      "सौंदर्य व कला की साधना: अपनी शुक्र ऊर्जा को संगीत, कला, डिजाइन, सलीके और घर-परिवार को सुंदर व सुखमय बनाने में लगाएं।",
      "भोग में संयम: सुख-सुविधाओं का आनंद कृतज्ञता के साथ लें, परंतु विलासिता, व्यसन या कर्ज लेकर दिखावा करने के गुलाम न बनें।",
      "नारी शक्ति का सम्मान: स्त्रियों, माता, बहन व जीवनसाथी का सदैव आदर करें—यही शुक्र आत्मकारक को परम शुभ बनाता है।"
    ],
    avoidListEn: [
      "Never engage in infidelity, deceitful flirtation, or disrespecting a committed partner.",
      "Avoid excessive indulgence in intoxicating comforts, vanity, or superficial judgment of others."
    ],
    avoidListHi: [
      "वैवाहिक या प्रेम जीवन में विश्वासघात, अनैतिक आकर्षण या जीवनसाथी के अपमान से पूर्णतः बचें।",
      "नशे, अति-विलासिता और केवल बाहरी सुंदरता के आधार पर लोगों को आंकने की भूल न करें।"
    ],
    remediesEn: [
      { title: "Maha Lakshmi & Parvati Devotion", desc: "Worship Goddess Lakshmi or Gauri on Fridays; recite Sri Suktam or 'Om Shum Shukraya Namah' 108 times." },
      { title: "White Sweets & Cow Seva", desc: "Feed fresh green fodder or white flour rotis with ghee to cows on Fridays; donate kheer, sugar, or white cloth to needy girls." },
      { title: "Clean & Fragrant Sanctuary", desc: "Keep your bedroom and living quarters spotless, well-lit, and gently fragrant with natural sandalwood or rose." },
      { title: "Purity Tapasya (Core Remedy)", desc: "Observe fidelity in thought, word, and commitment; practice giving sincere care to loved ones with zero expectation of return." }
    ],
    remediesHi: [
      { title: "मां लक्ष्मी व गौरी साधना", desc: "शुक्रवार को माता महालक्ष्मी की उपासना करें तथा श्री सूक्त या 'ॐ शुं शुक्राय नमः' का १०८ बार जप करें।" },
      { title: "शुक्रवार दान व गौ-सेवा", desc: "शुक्रवार को गाय को घी लगी रोटी खिलाएं तथा कन्याओं या निर्धनों को खीर, मिश्री, चावल या सफेद वस्त्र भेंट करें।" },
      { title: "स्वच्छ व सुवासित वातावरण", desc: "अपने शयनकक्ष व कार्यस्थल को स्वच्छ, सुसज्जित व चंदन/गुलाब की सौम्य सुगंध से युक्त रखें।" },
      { title: "निष्ठा तपस्या (सर्वोच्च उपाय)", desc: "मन, वचन व कर्म से चारित्रिक पवित्रता और जीवनसाथी के प्रति निस्वार्थ समर्पण ही शुक्र आत्मकारक का सबसे बड़ा उपाय है।" }
    ],
    deityEn: "Goddess Maha Lakshmi / Goddess Parvati / Sri Radha-Krishna",
    deityHi: "माता महालक्ष्मी, मां पार्वती एवं श्री राधा-कृष्ण"
  },

  Saturn: {
    planet: "Saturn",
    planetHi: "शनि",
    symbol: "♄",
    color: "#A78BFA",
    archetypeEn: "The Karma Yogi — Mastering Endurance, Humility & Selfless Service",
    archetypeHi: "कर्मयोगी तपस्वी — धैर्य, न्याय, श्रम का आदर व निस्वार्थ सेवा",
    soulMeaningEn:
      "With Shani (Saturn) as your Atmakaraka, Maharishi Jaimini considers this a mark of profound karmic depth and spiritual maturity. Your soul has chosen a path where shortcuts fail, forcing you to build everything through perseverance, realism, and humility. Though early delays or sorrows may test your spirit, Saturn rewards steadfast endurance with unshakeable, timeless greatness and deep detachment.",
    soulMeaningHi:
      "शनि का आत्मकारक होना जीवन में गहन कर्म-संस्कार व आध्यात्मिक परिपक्वता का संकेत है। आपके जीवन में कोई भी शॉर्टकट काम नहीं करता—हर बड़ी उपलब्धि धैर्य, अनुशासन व निरंतर परिश्रम से ही प्राप्त होती है। जीवन के शुरुआती संघर्ष आपको निखारकर हीरा बनाते हैं; जब आप शिकायत छोड़कर कर्मयोग व सेवा अपनाते हैं, तो शनि आपको अटल, स्थायी सफलता व मान-सम्मान प्रदान करते हैं।",
    karmicLessonEn:
      "Accepting karmic duties without bitterness, overcoming chronic pessimism or laziness, and serving the vulnerable with heartfelt dignity.",
    karmicLessonHi:
      "दुःख या विलंब से निराश होकर शिकायत न करना, आलस्य त्यागना और स्वयं की पीड़ा को दूसरों के प्रति करुणा व सेवा में बदलना।",
    howToLiveEn: [
      "Embrace Honest, Patient Labor: Show up consistently every day without chasing overnight luck; trust slow compounding and disciplined routines.",
      "Revere Workers, Elders & the Underprivileged: Treat domestic staff, drivers, laborers, elderly people, and differently-abled individuals with extraordinary kindness and fair pay.",
      "Live with Uncompromising Integrity: Never take bribes, cheat taxes/dues, or exploit helpless people—Saturn delivers swift karma on ethics.",
      "Cultivate Detachment & Inner Joy: Accept delays calmly as divine refinement; schedule time for laughter and emotional warmth so discipline never becomes coldness."
    ],
    howToLiveHi: [
      "निष्ठावान व धैर्यपूर्ण कर्म: त्वरित लाभ या भाग्य के भरोसे बैठने के बजाय नियमित परिश्रम, समय की पाबंदी और अनुशासन को जीवन मंत्र बनाएं।",
      "श्रमिकों व निर्धनों का सम्मान: अपने घर या ऑफिस के कर्मचारियों, मजदूरों, बुजुर्गों व दिव्यांगों से अत्यंत विनम्रता से पेश आएं और उनका हक समय पर दें।",
      "पूर्ण ईमानदारी व न्याय: किसी के साथ अन्याय, धोखा या शोषण कभी न करें; शनिदेव न्याय व सत्य के प्रति तुरंत फल देते हैं।",
      "वैराग्य व मन की शांति: बाधाओं या देरी पर घबराएं नहीं; ईश्वर पर भरोसा रखें और जीवन में हास्य व पारिवारिक स्नेह बनाए रखें।"
    ],
    avoidListEn: [
      "Never mistreat, underpay, or humiliate subordinates, laborers, elderly parents, or the sick.",
      "Avoid cynicism, procrastination, and unethical shortcuts."
    ],
    avoidListHi: [
      "निर्धनों, सेवकों, मजदूरों, बीमारों या वृद्धों का अपमान या उनका हक मारने की भूल कभी न करें।",
      "नकारात्मक सोच, आलस्य और अनैतिक शॉर्टकट से सदैव दूर रहें।"
    ],
    remediesEn: [
      { title: "Saturday Peepal & Shani Worship", desc: "Light a mustard oil diya beneath a Peepal tree on Saturday evenings and chant 'Om Sham Shanicharaya Namah' 108 times." },
      { title: "Hanuman & Kali Protection", desc: "Recite Hanuman Chalisa or Bajrang Baan regularly—devotion to Hanuman immediately softens Saturn's harsh trials." },
      { title: "Selfless Labor & Food Seva", desc: "Donate black sesame seeds, black urad dal, mustard oil, footwear, or warm blankets to poor laborers; feed crows or needy elders." },
      { title: "Humility Tapasya (Core Remedy)", desc: "Perform one anonymous act of service weekly for someone who can never repay you; cultivate joyful endurance." }
    ],
    remediesHi: [
      { title: "शनिवार पीपल दीप व मंत्र", desc: "प्रत्येक शनिवार सायंकाल पीपल के वृक्ष के नीचे सरसों के तेल का दीपक जलाएं और 'ॐ शं शनैश्चराय नमः' का १०८ बार जप करें।" },
      { title: "श्री हनुमान चालीसा पाठ", desc: "प्रतिदिन हनुमान चालीसा का पाठ करें; श्री हनुमान जी की भक्ति शनि के समस्त कष्टों को तत्काल हर लेती है।" },
      { title: "शनिवार दान व अन्न सेवा", desc: "शनिवार को काले तिल, उड़द दाल, सरसों का तेल, जूते-चप्पल या कंबल जरूरतमंद श्रमिकों को दान करें।" },
      { title: "विनम्र सेवा तपस्या (सर्वोच्च उपाय)", desc: "सप्ताह में एक बार किसी असहाय या निर्धन की बिना किसी स्वार्थ व प्रचार के सहायता करें—यही शनि आत्मकारक की सर्वश्रेष्ठ साधना है।" }
    ],
    deityEn: "Lord Hanuman / Lord Shani / Lord Brahma / Kali",
    deityHi: "श्री हनुमान जी, भगवान शनिदेव एवं महाकाली"
  },

  Rahu: {
    planet: "Rahu",
    planetHi: "राहु",
    symbol: "☊",
    color: "#94A3B8",
    archetypeEn: "The Boundary Breaker — Mastering Transparency & Transcending Illusion",
    archetypeHi: "माया-विजेता अन्वेषक — भ्रम व छल से मुक्ति एवं सत्य-उन्मुख नवाचार",
    soulMeaningEn:
      "Under the 8-planet Jaimini system (calculating Rahu's degree backwards from 30°), Rahu becomes Atmakaraka when your soul harbors intense, unfulfilled worldly ambitions and revolutionary curiosity. Your life often unfolds through unconventional paths, foreign lands, technology, and sudden breakthroughs. Your paramount spiritual challenge is conquering Maya—replacing illusion, anxiety, and shortcuts with radical honesty and fearless clarity.",
    soulMeaningHi:
      "८-ग्रह जैमिनी पद्धति (जहां राहु की अंश-गणना ३०° से उल्टी की जाती है) के अनुसार राहु का आत्मकारक होना जीवन में तीव्र महत्वाकांक्षा, लीक से हटकर सोचने की क्षमता, विदेश/तकनीक से जुड़ाव और अचानक बड़े परिवर्तनों का सूचक है। आपकी आत्मा की सबसे बड़ी परीक्षा 'माया व भ्रम' पर विजय पाना है—अर्थात् शॉर्टकट, दिखावे या बेचैनी से बचकर पूर्ण पारदर्शिता व आध्यात्मिक स्पष्टता को अपनाना।",
    karmicLessonEn:
      "Breaking free from obsessive cravings, paranoia, deceptive illusions, and toxic dependencies; channeling disruptive brilliance into ethical innovation.",
    karmicLessonHi:
      "असंतोष, अत्यधिक लालसा, मानसिक भ्रम, शंका और अनैतिक शॉर्टकट की प्रवृत्ति से मुक्त होकर अपनी अद्भुत बुद्धि को सत्य व जनकल्याण में लगाना।",
    howToLiveEn: [
      "Live with Radical Transparency: Never resort to manipulation, fraud, or smoke-and-mirrors tactics; purity of intention turns Rahu into limitless genius.",
      "Ground Obsessive Desires: Practice daily mindfulness to notice restless chasing of 'more'—cultivate contentment and clear mental boundaries.",
      "Innovate for Universal Good: Channel your boundary-breaking mind into cutting-edge technology, research, psychology, cross-cultural work, or social reform.",
      "Maintain Clean Habits & Surroundings: Keep your residence spotless (especially the South-West), avoid addictive substances, and eat pure, fresh meals."
    ],
    howToLiveHi: [
      "पूर्ण पारदर्शिता व निष्कपटता: जीवन में कभी भी धोखाधड़ी, झूठे दिखावे या गैर-कानूनी शॉर्टकट का सहारा न लें; स्वच्छ नीयत राहु को अद्भुत राजयोग बना देती है।",
      "मन व इच्छाओं का संतुलन: हर समय नई लालसा या असंतोष में दौड़ने के बजाय ध्यान व कृतज्ञता द्वारा मन को वर्तमान में स्थिर रखें।",
      "सकारात्मक नवाचार: अपनी क्रांतिकारी सोच व शोध क्षमता का उपयोग आधुनिक विज्ञान, तकनीक, अनुसंधान व सामाजिक सुधार के कार्यों में करें।",
      "व्यसन से दूरी व स्वच्छता: नशीले पदार्थों, जुए या अस्वास्थ्यकर आदतों से पूर्णतः दूर रहें और घर के नैऋत्य कोण (South-West) को स्वच्छ रखें।"
    ],
    avoidListEn: [
      "Never engage in gambling, speculative scams, deceitful schemes, or mind-altering addictions.",
      "Avoid chronic distrust of well-wishers or disrespecting cleaning workers and marginalized people."
    ],
    avoidListHi: [
      "सट्टा, जुआ, त्वरित अमीर बनने के संदिग्ध सौदे या किसी भी प्रकार के नशे से बिल्कुल दूर रहें।",
      "सफाई कर्मचारियों, श्रमिकों व अपने शुभचिंतकों पर अनावश्यक संदेह या उनका अनादर कभी न करें।"
    ],
    remediesEn: [
      { title: "Goddess Durga & Kalabhairava Worship", desc: "Recite Durga Chalisa or Devi Kavacham regularly; chant 'Om Bhram Bhreem Bhroum Sah Rahave Namah' on Saturdays." },
      { title: "Maha Mrityunjaya Grounding", desc: "Chant Maha Mrityunjaya Mantra 11 times daily to calm sudden mental restlessness, fear, and erratic energy." },
      { title: "Animal & Marginalized Seva", desc: "Feed stray dogs respectfully, offer seven grains (Saptadhanya) to birds, and support sanitation workers generously." },
      { title: "Clarity Tapasya (Core Remedy)", desc: "Commit to zero deception in relationships and finances; replace vague fears with factual reflection and daily meditation." }
    ],
    remediesHi: [
      { title: "मां दुर्गा व भैरव साधना", desc: "दुर्गा चालीसा या देवी कवच का नित्य पाठ करें तथा शनिवार को 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः' का जप करें।" },
      { title: "महामृत्युंजय मंत्र रक्षा", desc: "नित्य प्रातः ११ बार महामृत्युंजय मंत्र का जप करने से राहु का मानसिक भ्रम, भय व अस्थिरता तुरंत शांत होती है।" },
      { title: "पक्षी, श्वान व श्रमिक सेवा", desc: "पक्षियों को सप्तधान्य (सात अनाज) डालें, मूक श्वानों (कुत्तों) को भोजन दें तथा सफाईकर्मियों की सेवा व सम्मान करें।" },
      { title: "सत्य-स्पष्टता तपस्या (सर्वोच्च उपाय)", desc: "सभी वित्तीय व निजी संबंधों में शत-प्रतिशत ईमानदारी व पारदर्शिता बरतना ही राहु आत्मकारक का सबसे प्रभावशाली उपाय है।" }
    ],
    deityEn: "Goddess Durga / Lord Bhairava / Lord Shiva",
    deityHi: "मां दुर्गा, भगवान कालभैरव एवं भगवान शिव"
  }
};

const KARAKAMSA_INSIGHTS = {
  Aries: { en: "Indicates an active, independent, courageous soul mission where spiritual growth happens through decisive action, pioneering initiatives, and mastering impulsive Mars energy.", hi: "मेष कारकांश लग्न स्वतंत्र, साहसी और कर्मठ आत्म-उद्देश्य को दर्शाता है, जहां निर्णायक कदम उठाने व क्रोध पर विजय पाने से आध्यात्मिक प्रगति होती है।" },
  Taurus: { en: "Points to an enduring, aesthetic, and value-driven soul path flourishing through patience, art, financial stewardship, and sensory purity.", hi: "वृषभ कारकांश लग्न स्थिर, कलात्मक व समृद्धिशाली आत्म-यात्रा का सूचक है, जिसमें धैर्य, कला व संवेदनशील संयम से उत्कर्ष होता है।" },
  Gemini: { en: "Bestows an inquisitive, communicative, and scholarly soul nature that attains liberation through honest dialogue, writing, teaching, and analytical discernment.", hi: "मिथुन कारकांश लग्न जिज्ञासु, वाक्पटु व बुद्धिजीवी स्वभाव देता है, जिसकी उन्नति सत्यपूर्ण संवाद, लेखन व ज्ञान के आदान-प्रदान से होती है।" },
  Cancer: { en: "Signals a deeply compassionate, nurturing, and intuitive soul blueprint linked to family protection, public empathy, healing, and emotional depth.", hi: "कर्क कारकांश लग्न अत्यंत करुणामय, संवेदनशील व संरक्षक आत्मा का प्रतीक है, जो परिवार रक्षा, जनसेवा व मानसिक शांति से विकसित होता है।" },
  Leo: { en: "Marks a noble, dignified, and fearless spiritual core oriented toward ethical leadership, self-reliance, righteousness, and inspiring governance.", hi: "सिंह कारकांश लग्न तेजस्वी, स्वाभिमानी व धर्मनिष्ठ नेतृत्व क्षमता दर्शाता है, जो अहंकार रहित राजधर्म व न्याय से फलीभूत होता है।" },
  Virgo: { en: "Reflects a meticulous, service-oriented, and analytical soul journey thriving in healing sciences, craftsmanship, precise problem-solving, and humble service.", hi: "कन्या कारकांश लग्न सूक्ष्म विश्लेषक, सेवाभावी व कुशल शिल्पी प्रकृति का द्योतक है, जिसमें चिकित्सा, सेवा व कर्तव्यनिष्ठा से सिद्धि मिलती है।" },
  Libra: { en: "Highlights a diplomatic, fair-minded, and partnership-oriented soul evolution centered around justice, commercial harmony, and relational balance.", hi: "तुला कारकांश लग्न न्यायप्रिय, कूटनीतिक व संतुलनकारी आत्मा को दर्शाता है, जिसकी सिद्धि निष्पक्ष व्यवहार, व्यापार व दांपत्य सामंजस्य से होती है।" },
  Scorpio: { en: "Reveals a profound, transformative, and investigative soul frequency drawn to psychology, occult research, deep healing, and inner alchemy.", hi: "वृश्चिक कारकांश लग्न गहन शोधकर्ता, रहस्यदर्शी व रूपांतरणकारी चेतना प्रदान करता है, जो मनोविज्ञान, आध्यात्म व गूढ़ विद्या से प्रगति करता है।" },
  Sagittarius: { en: "Signifies a philosophical, truth-seeking, and dharmic soul destiny inspired by higher learning, ethical counsel, pilgrimage, and visionary optimism.", hi: "धनु कारकांश लग्न दार्शनिक, धर्मनिष्ठ व सत्य-अन्वेषी आत्मा का परिचायक है, जो उच्च विद्या, गुरु कृपा व मार्गदर्शन से शिखर पाती है।" },
  Capricorn: { en: "Denotes a resilient, practical, and karma-focused soul mission achieving enduring stature through patient perseverance, social responsibility, and humility.", hi: "मकर कारकांश लग्न कर्मठ, व्यावहारिक व अनुशासित आत्म-यात्रा दर्शाता है, जिसमें धैर्यपूर्ण श्रम व जन-उत्तरदायित्व से स्थायी कीर्ति मिलती है।" },
  Aquarius: { en: "Indicates an unconventional, humanitarian, and visionary soul seeking collective upliftment, social reform, spiritual detachment, and scientific insight.", hi: "कुंभ कारकांश लग्न लोक-कल्याणकारी, स्वतंत्रचेता व समाज-सुधारक आत्मा को प्रकट करता है, जो मानवता की सेवा व वैराग्य से पूर्णता पाती है।" },
  Pisces: { en: "Represents a deeply spiritual, compassionate, and liberated soul essence naturally inclined toward meditation, selfless surrender, mystical devotion, and Moksha.", hi: "मीन कारकांश लग्न परम आध्यात्मिक, करुणावान व मोक्ष-उन्मुख आत्मा का प्रतीक है, जो ध्यान, भक्ति व निस्वार्थ समर्पण से परम शांति पाती है।" }
};

const ISHTA_DEVATA_MAP = {
  Sun: { en: "Lord Shiva / Surya Narayana / Sri Rama", hi: "भगवान शिव / सूर्यनारायण / प्रभु श्रीराम" },
  Moon: { en: "Goddess Parvati / Gauri / Sri Krishna", hi: "माता पार्वती (गौरी) / भगवान श्रीकृष्ण" },
  Mars: { en: "Lord Hanuman / Lord Narasimha / Skanda (Kartikeya)", hi: "श्री हनुमान जी / भगवान नृसिंह / कार्तिकेय" },
  Mercury: { en: "Lord Vishnu / Sri Krishna / Lord Ganesha", hi: "भगवान श्री विष्णु / श्रीकृष्ण / श्री गणेश" },
  Jupiter: { en: "Lord Dakshinamurthy / Sada Shiva / Sri Vamana", hi: "भगवान दक्षिणामूर्ति / सदाशिव / श्री वामन" },
  Venus: { en: "Goddess Maha Lakshmi / Goddess Radha", hi: "माता महालक्ष्मी / श्री राधा रानी" },
  Saturn: { en: "Lord Brahma / Lord Narayana / Sri Hanuman", hi: "भगवान नारायण / ब्रह्मा जी / श्री हनुमान जी" },
  Rahu: { en: "Goddess Durga / Lord Varaha", hi: "मां दुर्गा / भगवान वराह" },
  Ketu: { en: "Lord Ganesha / Matsya Avatar", hi: "भगवान श्री गणेश / मत्स्य अवतार" }
};

function formatDegMinSec(degInSign) {
  const totalSec = Math.max(0, Math.round(degInSign * 3600));
  const d = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${d}°${m < 10 ? "0" : ""}${m}'${s < 10 ? "0" : ""}${s}"`;
}

function buildD9PlanetMap(planets) {
  const map = {}; // d9SignIdx -> [planetNames]
  Object.entries(planets).forEach(([pName, deg]) => {
    const d9Idx = getDivisionalSignIndex(deg, "D9");
    if (!map[d9Idx]) map[d9Idx] = [];
    map[d9Idx].push(pName);
  });
  return map;
}

function buildSchemeAnalysis(planets, planetData, includeRahu, d9Map, lang) {
  const isHi = lang === "hi";
  const planetList = includeRahu
    ? ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu"]
    : ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];

  const entries = planetList.map(pName => {
    const rawLon = planets[pName] ?? 0;
    const rawDegInSign = ((rawLon % 30) + 30) % 30;
    const karakaDeg = pName === "Rahu" ? 30 - rawDegInSign : rawDegInSign;
    const pd = planetData?.[pName] || {};
    const signIdx = Math.floor((((rawLon % 360) + 360) % 360) / 30);
    const signMeta = SIGNS_META[signIdx] || SIGNS_META[0];

    return {
      planet: pName,
      planetHi: PLANET_NAMES_HI[pName] || pName,
      rawLon,
      rawDegInSign,
      karakaDeg,
      formattedActualDeg: formatDegMinSec(rawDegInSign),
      formattedKarakaDeg: formatDegMinSec(karakaDeg),
      isReverseComputed: pName === "Rahu",
      sign: signMeta.name,
      signSanskrit: signMeta.sanskrit,
      signHi: signMeta.nameHi,
      house: pd.house || 1,
      status: pd.status || "Active",
      nakshatra: pd.nakshatra || "",
      nakshatraHi: pd.nakshatraHi || ""
    };
  });

  // Sort descending by effective Jaimini Karaka progression
  entries.sort((a, b) => b.karakaDeg - a.karakaDeg);

  const roles = includeRahu ? CHARA_KARAKA_ROLES_8 : CHARA_KARAKA_ROLES_7;
  const charaKarakas = entries.map((entry, idx) => {
    const role = roles[idx] || roles[roles.length - 1];
    return {
      ...entry,
      code: role.code,
      roleNameEn: role.nameEn,
      roleNameHi: role.nameHi,
      roleDescEn: role.roleEn,
      roleDescHi: role.roleHi,
      icon: role.icon
    };
  });

  const akEntry = charaKarakas[0];
  const akProfile = ATMAKARAKA_PROFILES[akEntry.planet] || ATMAKARAKA_PROFILES.Sun;

  // Karakamsa = D9 Navamsa sign of the Atmakaraka
  const d9SignIdx = getDivisionalSignIndex(akEntry.rawLon, "D9");
  const karakamsaMeta = SIGNS_META[d9SignIdx] || SIGNS_META[0];
  const karakamsaInsight = KARAKAMSA_INSIGHTS[karakamsaMeta.name] || KARAKAMSA_INSIGHTS.Aries;

  // Ishta Devata from 12th house from Karakamsa in D9
  const twelfthFromKarakamsaIdx = (d9SignIdx + 11) % 12;
  const twelfthSignMeta = SIGNS_META[twelfthFromKarakamsaIdx] || SIGNS_META[0];
  const occupantsIn12th = (d9Map[twelfthFromKarakamsaIdx] || []).filter(p => p !== akEntry.planet);
  const allOccupants12th = d9Map[twelfthFromKarakamsaIdx] || [];
  let ishtaPlanet = twelfthSignMeta.lord;
  let ishtaSourceEn = `Lord of 12th from Karakamsa (${twelfthSignMeta.name})`;
  let ishtaSourceHi = `कारकांश से १२वें भाव (${twelfthSignMeta.nameHi}) के स्वामी`;

  if (occupantsIn12th.length > 0) {
    // Pick planet with highest degree among occupants in 12th from Karakamsa
    let topOcc = occupantsIn12th[0];
    let topDeg = -1;
    occupantsIn12th.forEach(occ => {
      const deg = ((planets[occ] || 0) % 30);
      const eff = occ === "Rahu" ? 30 - deg : deg;
      if (eff > topDeg) {
        topDeg = eff;
        topOcc = occ;
      }
    });
    ishtaPlanet = topOcc;
    ishtaSourceEn = `${topOcc} placed 12th from Karakamsa in D9 (${twelfthSignMeta.name})`;
    ishtaSourceHi = `नवांश (D9) में कारकांश से १२वें भाव (${twelfthSignMeta.nameHi}) में स्थित ${PLANET_NAMES_HI[topOcc] || topOcc}`;
  } else if (allOccupants12th.length > 0) {
    ishtaPlanet = allOccupants12th[0];
    ishtaSourceEn = `${allOccupants12th[0]} placed 12th from Karakamsa in D9`;
    ishtaSourceHi = `नवांश (D9) में कारकांश से १२वें भाव में स्थित ग्रह`;
  }

  const ishtaDevata = ISHTA_DEVATA_MAP[ishtaPlanet] || ISHTA_DEVATA_MAP[akEntry.planet] || ISHTA_DEVATA_MAP.Sun;

  // Tailored House Placement Insight in D1
  const akHouse = akEntry.house || 1;
  const houseGuidance = getAtmakarakaHouseGuidance(akEntry.planet, akHouse, isHi);

  return {
    scheme: includeRahu ? "8-planet" : "7-planet",
    schemeLabelEn: includeRahu ? "8-Planet Jaimini (with Rahu Reverse Rule)" : "7-Planet Classical (Parashari / K.N. Rao)",
    schemeLabelHi: includeRahu ? "८-ग्रह जैमिनी पद्धति (राहु सहित)" : "७-ग्रह शास्त्रीय पद्धति (पराशरी / के.एन. राव)",
    atmakaraka: akEntry,
    profile: akProfile,
    karakamsa: {
      sign: karakamsaMeta.name,
      signSanskrit: karakamsaMeta.sanskrit,
      signHi: karakamsaMeta.nameHi,
      lord: karakamsaMeta.lord,
      lordHi: karakamsaMeta.lordHi,
      insightEn: karakamsaInsight.en,
      insightHi: karakamsaInsight.hi
    },
    ishtaDevata: {
      planet: ishtaPlanet,
      planetHi: PLANET_NAMES_HI[ishtaPlanet] || ishtaPlanet,
      deityEn: ishtaDevata.en,
      deityHi: ishtaDevata.hi,
      sourceEn: ishtaSourceEn,
      sourceHi: ishtaSourceHi
    },
    houseGuidance,
    charaKarakas
  };
}

function getAtmakarakaHouseGuidance(planetName, houseNum, isHi) {
  const houseDomainMap = {
    1: { en: "Self, Body & Identity", hi: "लग्न (स्वयं, व्यक्तित्व व जीवन दिशा)" },
    2: { en: "Speech, Lineage & Wealth", hi: "द्वितीय भाव (वाणी, कुटुंब व संचित धन)" },
    3: { en: "Courage, Siblings & Effort", hi: "तृतीय भाव (पराक्रम, प्रयास व सहोदर)" },
    4: { en: "Home, Mother & Inner Peace", hi: "चतुर्थ भाव (माता, गृह सुख व मानसिक शांति)" },
    5: { en: "Intelligence, Children & Creativity", hi: "पंचम भाव (बुद्धि, संतान व पूर्व पुण्य)" },
    6: { en: "Service, Healing & Overcoming Obstacles", hi: "षष्ठ भाव (सेवा, संघर्ष व स्वास्थ्य साधना)" },
    7: { en: "Marriage, Partnerships & Public Life", hi: "सप्तम भाव (दांपत्य, जीवनसाथी व साझेदारी)" },
    8: { en: "Transformation, Occult & Longevity", hi: "अष्टम भाव (गूढ़ ज्ञान, परिवर्तन व आत्म-शोध)" },
    9: { en: "Dharma, Gurus & Higher Fortune", hi: "नवम भाव (धर्म, गुरुकृपा व भाग्य)" },
    10: { en: "Career, Dharma-in-Action & Public Authority", hi: "दशम भाव (कर्म, करियर व सामाजिक प्रतिष्ठा)" },
    11: { en: "Gains, Networks & Aspirations", hi: "एकादश भाव (लाभ, मित्र व महत्वाकांक्षा)" },
    12: { en: "Liberation (Moksha), Solitude & Foreign Spheres", hi: "द्वादश भाव (मोक्ष, दान, ध्यान व विदेश)" }
  };

  const dom = houseDomainMap[houseNum] || houseDomainMap[1];

  if (isHi) {
    return `आपका आत्मकारक ग्रह ${PLANET_NAMES_HI[planetName] || planetName} जन्म कुंडली के ${houseNum}वें भाव — ${dom.hi} में विराजमान है। इसका सीधा अर्थ यह है कि आपकी आत्मा की मुख्य परीक्षा व सबसे बड़ा भाग्योदय इसी क्षेत्र से जुड़ा है: इस भाव से संबंधित कर्तव्यों को निस्वार्थ भाव व सत्यनिष्ठा से निभाना आपके लिए सर्वोत्तम कर्म-उपाय है।`;
  }
  return `Your Atmakaraka ${planetName} is placed in House ${houseNum} (${dom.en}). Consequently, your soul's primary spiritual curriculum and deepest life evolution unfold directly through this sphere: honoring the responsibilities of House ${houseNum} with integrity unlocks immense grace.`;
}

/**
 * Main entry point: calculates complete Jaimini Atmakaraka & Chara Karaka analysis
 * using both 7-planet (Classical Parashari/KN Rao) and 8-planet (Rahu Reverse Degree) methods.
 */
export function calculateAtmakarakaAnalysis(planets, planetData, lang = "en") {
  if (!planets) return null;
  const d9Map = buildD9PlanetMap(planets);

  const scheme7 = buildSchemeAnalysis(planets, planetData, false, d9Map, lang);
  const scheme8 = buildSchemeAnalysis(planets, planetData, true, d9Map, lang);

  const differsIn8 = scheme7.atmakaraka.planet !== scheme8.atmakaraka.planet;

  return {
    primary: scheme7,
    sevenPlanet: scheme7,
    eightPlanet: scheme8,
    rahuOverridesInEightPlanet: differsIn8,
    summaryNoteEn: differsIn8
      ? `Classical 7-Planet Jaimini yields ${scheme7.atmakaraka.planet} (${scheme7.atmakaraka.formattedKarakaDeg}), while the 8-Planet Jaimini method (counting Rahu in reverse from 30°) places Rahu at ${scheme8.atmakaraka.formattedKarakaDeg} as Atmakaraka.`
      : `Both 7-Planet Classical and 8-Planet Jaimini systems unanimously confirm ${scheme7.atmakaraka.planet} (${scheme7.atmakaraka.formattedKarakaDeg}) as your supreme Atmakaraka.`,
    summaryNoteHi: differsIn8
      ? `७-ग्रह शास्त्रीय जैमिनी पद्धति से ${scheme7.atmakaraka.planetHi} (${scheme7.atmakaraka.formattedKarakaDeg}) आत्मकारक हैं, जबकि ८-ग्रह पद्धति (राहु की ३०° से विपरीत गणना) में राहु (${scheme8.atmakaraka.formattedKarakaDeg}) आत्मकारक बनते हैं।`
      : `७-ग्रह शास्त्रीय व ८-ग्रह जैमिनी—दोनों ही पद्धतियां आपकी कुंडली में ${scheme7.atmakaraka.planetHi} (${scheme7.atmakaraka.formattedKarakaDeg}) को सर्वसम्मत आत्मकारक सिद्ध करती हैं।`
  };
}
