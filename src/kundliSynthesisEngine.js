/**
 * ─────────────────────────────────────────────────────────────────────────────
 * HOLISTIC KUNDLI SYNTHESIS & REAL-LIFE SECTOR PREDICTION ENGINE
 * ─────────────────────────────────────────────────────────────────────────────
 * Combines EVERY chart layer simultaneously for hyper-personalized, realistic
 * predictions unique to each native's Kundli:
 * 1. All 35 mathematically possible 2-planet conjunctions (Yutis) + 3+ planet
 *    Stellium (Tri-Graha / Chatur-Graha Yoga) synthesis.
 * 2. Per-House Combination Analysis (All 12 Houses):
 *    Occupants + Yuti Pairs + House Lord Placement + Incoming 100% Drishtis +
 *    Sarvashtakavarga (SAV) Bindus -> Composite Score & Concrete Verdict.
 * 3. Closest-to-Reality Predictions across 8 Core Life Sectors combining
 *    occupants, house lords, conjunctions, Drishtis, SAV, active Dasha,
 *    Atmakaraka/Amatyakaraka/Darakaraka, and Nadi Marriage promise.
 */

const PLANET_HI = {
  Sun: "सूर्य", Moon: "चंद्र", Mars: "मंगल", Mercury: "बुध",
  Jupiter: "बृहस्पति", Venus: "शुक्र", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु"
};

const HOUSE_SHORT = {
  1:  { en: "Self & Vitality",        hi: "व्यक्तित्व व स्वास्थ्य" },
  2:  { en: "Wealth & Speech",        hi: "धन, कुटुंब व वाणी" },
  3:  { en: "Courage & Skills",       hi: "पराक्रम, प्रयास व कौशल" },
  4:  { en: "Home, Mother & Assets",  hi: "माता, गृह, वाहन व सुख" },
  5:  { en: "Intellect & Romance",    hi: "बुद्धि, शिक्षा, संतान व प्रेम" },
  6:  { en: "Work, Health & Rivals",  hi: "सेवा, रोग, शत्रु व प्रतिस्पर्धा" },
  7:  { en: "Marriage & Partners",    hi: "विवाह, जीवनसाथी व साझेदारी" },
  8:  { en: "Transformation & Occult", hi: "आयु, परिवर्तन व गूढ़ ज्ञान" },
  9:  { en: "Fortune, Guru & Dharma", hi: "भाग्य, धर्म व पिता" },
  10: { en: "Career & Authority",     hi: "करियर, कर्म व प्रतिष्ठा" },
  11: { en: "Income & Gains",         hi: "आय, लाभ व मित्र" },
  12: { en: "Foreign, Loss & Moksha", hi: "विदेश, व्यय, ध्यान व मोक्ष" }
};

/**
 * Complete dictionary of all 35 real 2-planet conjunctions (Yutis).
 * Key format: alphabetically sorted planet pair joined with "+".
 */
const PAIR_YUTIS = {
  "Moon+Sun": {
    nameEn: "Amavasya Yoga (Sun + Moon)",
    nameHi: "अमावस्या योग (सूर्य + चंद्र)",
    tone: "mixed",
    en: "Fuses ego/willpower with deep emotions. Strong focus and intense drive, but mind oscillates under stress; mindfulness builds remarkable authority.",
    hi: "आत्मबल और भावनाओं का संगम। गहन एकाग्रता व दृढ़ निश्चय देता है, पर तनाव में मानसिक उतार-चढ़ाव संभव; ध्यान से अद्भुत नेतृत्व बनता है।"
  },
  "Mars+Sun": {
    nameEn: "Aditya-Mangal Yoga (Sun + Mars)",
    nameHi: "आदित्य-मंगल योग (सूर्य + मंगल)",
    tone: "intense",
    en: "Explosive executive energy, fearless bravery, and sharp competitive drive. Excels in leadership, engineering, defense, or surgery; tame sudden temper.",
    hi: "प्रचंड नेतृत्व ऊर्जा, निर्भीकता व पराक्रम। प्रशासन, इंजीनियरिंग, रक्षा व शल्य चिकित्सा में शीर्ष सफलता; क्रोध पर नियंत्रण रखें।"
  },
  "Mercury+Sun": {
    nameEn: "Budhaditya Yoga (Sun + Mercury)",
    nameHi: "बुधादित्य योग (सूर्य + बुध)",
    tone: "auspicious",
    en: "Classical Raja Yoga of razor-sharp intellect, persuasive eloquence, managerial brilliance, and recognition through strategic communication.",
    hi: "तीक्ष्ण बुद्धि, प्रभावी वाक्पटुता, प्रशासनिक कुशलता और उच्च बौद्धिक प्रतिष्ठा देने वाला श्रेष्ठ बुधादित्य राजयोग।"
  },
  "Jupiter+Sun": {
    nameEn: "Guru-Aditya Yoga (Sun + Jupiter)",
    nameHi: "गुरु-आदित्य योग (सूर्य + गुरु)",
    tone: "auspicious",
    en: "Noble moral authority, philosophical clarity, strong paternal blessings, and honored leadership in law, governance, finance, or education.",
    hi: "उच्च नैतिक नेतृत्व, ज्ञान, गुरु-पिता का आशीर्वाद व शासन, कानून, वित्त या शिक्षा में सम्मानजनक प्रतिष्ठा।"
  },
  "Sun+Venus": {
    nameEn: "Surya-Shukra Yoga (Sun + Venus)",
    nameHi: "सूर्य-शुक्र योग (सूर्य + शुक्र)",
    tone: "mixed",
    en: "Combines royal dignity with refined taste and artistic charisma. Strong success in luxury, media, or branding; balance pride in romance.",
    hi: "राजसी गरिमा व सौंदर्यबोध का मेल। कला, मीडिया व ब्रांडिंग में सफलता; प्रेम व दांपत्य में अहंकार से दूरी रखें।"
  },
  "Saturn+Sun": {
    nameEn: "Shani-Surya Sangharsh Yoga (Sun + Saturn)",
    nameHi: "सूर्य-शनि कर्म-परीक्षा योग (सूर्य + शनि)",
    tone: "challenging",
    en: "Tests ego against discipline and duty. Early friction with father or authorities matures into rock-solid resilience and earned authority after age 30.",
    hi: "अहंकार और अनुशासन की परीक्षा। प्रारंभिक जीवन में वरिष्ठों/पिता से मतभेद संभव, पर ३० की उम्र के बाद अटल सम्मान व स्थिरता।"
  },
  "Rahu+Sun": {
    nameEn: "Surya Grahan Yoga (Sun + Rahu)",
    nameHi: "सूर्य ग्रहण योग (सूर्य + राहु)",
    tone: "intense",
    en: "Unconventional ambition and desire for massive visibility. Brilliant for global tech, politics, or research; guard against sudden ego shocks or self-doubt.",
    hi: "अपरंपरागत महत्वाकांक्षा व बड़ी पहचान की चाह। ग्लोबल टेक, शोध या राजनीति में उछाल; भ्रम व अचानक विवाद से बचें।"
  },
  "Ketu+Sun": {
    nameEn: "Surya-Ketu Moksha Yoga (Sun + Ketu)",
    nameHi: "सूर्य-केतु साधना योग (सूर्य + केतु)",
    tone: "mixed",
    en: "Quiet inner sovereignty detached from shallow applause. Strong spiritual intuition, research acumen, and dignified humility; watch father/health dynamics.",
    hi: "बाहरी दिखावे से दूर आंतरिक आत्मबल। अध्यात्म, गूढ़ शोध व विनम्र नेतृत्व में श्रेष्ठ; स्वास्थ्य व पिता से संवाद का ध्यान रखें।"
  },
  "Mars+Moon": {
    nameEn: "Chandra-Mangal Yoga (Moon + Mars)",
    nameHi: "चंद्र-मंगल लक्ष्मी योग (चंद्र + मंगल)",
    tone: "auspicious",
    en: "Classic wealth-generating yoga combining emotional instinct with fearless execution. Strong enterprise earnings and property gains; soothe impatience.",
    hi: "धनार्जन व व्यावसायिक साहस का प्रबल लक्ष्मी योग। भूमि व उद्यम से लाभ; आवेश व जल्दबाजी पर संयम रखें।"
  },
  "Mercury+Moon": {
    nameEn: "Chandra-Budha Yoga (Moon + Mercury)",
    nameHi: "चंद्र-बुध कलात्मक बुद्धि योग (चंद्र + बुध)",
    tone: "auspicious",
    en: "Blends imagination with crisp logic—ideal for writing, marketing, psychology, product design, and empathetic leadership; curb nervous overthinking.",
    hi: "कल्पनाशक्ति व तर्कबुद्धि का सुंदर मेल। लेखन, मार्केटिंग, मनोविज्ञान व संवाद में उत्कृष्टता; अति-चिंतन से बचें।"
  },
  "Jupiter+Moon": {
    nameEn: "Gajakesari Yoga (Moon + Jupiter)",
    nameHi: "गजकेसरी योग (चंद्र + गुरु)",
    tone: "auspicious",
    en: "Premier prosperity yoga conferring wisdom, emotional poise, societal respect, generous character, and protective grace across life phases.",
    hi: "उच्च विवेक, यश, मानसिक शांति, सम्मान और दीर्घकालिक समृद्धि प्रदान करने वाला परम शुभ गजकेसरी योग।"
  },
  "Moon+Venus": {
    nameEn: "Chandra-Shukra Yoga (Moon + Venus)",
    nameHi: "चंद्र-शुक्र सौंदर्य योग (चंद्र + शुक्र)",
    tone: "auspicious",
    en: "Grants graceful charm, emotional tenderness, aesthetic talent, domestic comfort, and magnetic popularity in arts, hospitality, and relationships.",
    hi: "मधुर आकर्षण, कलात्मक प्रतिभा, भौतिक सुख-सुविधाएं और प्रेम व पारिवारिक जीवन में सौहार्द प्रदान करता है।"
  },
  "Moon+Saturn": {
    nameEn: "Vish Yoga / Tapasvi Mind (Moon + Saturn)",
    nameHi: "चंद्र-शनि विष / वैराग्य योग (चंद्र + शनि)",
    tone: "challenging",
    en: "Deep emotional seriousness and early solitude that forge extraordinary maturity, patience, and strategic realism. Daily joy & meditation lift melancholy.",
    hi: "गंभीर मन, धैर्य और गहन परिपक्वता। प्रारंभ में मानसिक दबाव या एकाकीपन दे सकता है; ध्यान व सकारात्मक दिनचर्या से अद्भुत स्थिरता।"
  },
  "Moon+Rahu": {
    nameEn: "Chandra Grahan Yoga (Moon + Rahu)",
    nameHi: "चंद्र ग्रहण योग (चंद्र + राहु)",
    tone: "intense",
    en: "Hyper-intuitive, vivid mind pulled toward innovation, foreign realms, and psychology. Grounding routines prevent anxiety loops or over-imagination.",
    hi: "तीव्र अंतर्ज्ञान, विदेश व मनोविज्ञान में गहरी रुचि। अनावश्यक चिंता, शंका व भ्रम को शांत रखने हेतु प्राणायाम अनिवार्य।"
  },
  "Ketu+Moon": {
    nameEn: "Chandra-Ketu Intuition Yoga (Moon + Ketu)",
    nameHi: "चंद्र-केतु अंतर्दृष्टि योग (चंद्र + केतु)",
    tone: "mixed",
    en: "Profound psychic sensitivity, spiritual depth, and minimal attachment to drama. Gifted in healing, counseling, and mysticism; nurture warm ties.",
    hi: "अद्भुत अंतर्ज्ञान, आध्यात्मिक झुकाव व एकाग्रता। मनोविज्ञान व ध्यान में सिद्धि; अपनों से भावनात्मक दूरी न बनने दें।"
  },
  "Mars+Mercury": {
    nameEn: "Mangal-Budha Yantrik Yoga (Mars + Mercury)",
    nameHi: "मंगल-बुध तार्किक ऊर्जा योग (मंगल + बुध)",
    tone: "mixed",
    en: "Razor-fast tactical intellect, sharp engineering/coding logic, and fearless debate skills. Watch blunt or sarcastic speech in close bonds.",
    hi: "तीक्ष्ण तकनीकी व तार्किक बुद्धि। इंजीनियरिंग, कोडिंग व तर्क में श्रेष्ठ; तीखी या कठोर वाणी से बचें।"
  },
  "Jupiter+Mars": {
    nameEn: "Guru-Mangal Dharma Yoga (Mars + Jupiter)",
    nameHi: "गुरु-मंगल धर्म-योद्धा योग (मंगल + गुरु)",
    tone: "auspicious",
    en: "Unites warrior courage with ethical wisdom. Strong success in leadership, law, surgery, engineering, and defending righteous causes with integrity.",
    hi: "साहस व ज्ञान का अद्वितीय संगम। नेतृत्व, न्याय, चिकित्सा व निर्माण में उच्च सफलता और समाज में सम्मान।"
  },
  "Mars+Venus": {
    nameEn: "Bhrigu-Mangal Passion Yoga (Mars + Venus)",
    nameHi: "मंगल-शुक्र आकर्षण योग (मंगल + शुक्र)",
    tone: "auspicious",
    en: "High personal magnetism, romantic passion, dynamic creativity, and flair for design, lifestyle, or performing arts. Balance desire with loyalty.",
    hi: "तीव्र आकर्षण, रचनात्मक जोश व प्रेम ऊर्जा। कला, डिजाइन व मीडिया में चमत्कार; संबंधों में धैर्य व निष्ठा रखें।"
  },
  "Mars+Saturn": {
    nameEn: "Mangal-Shani Dwandwa Yoga (Mars + Saturn)",
    nameHi: "मंगल-शनि संघर्ष-विजय योग (मंगल + शनि)",
    tone: "challenging",
    en: "Accelerator meets brake: immense inner pressure that builds unbreakable tenacity, heavy-engineering mastery, and grit once frustration is mastered.",
    hi: "प्रचंड ऊर्जा व कठोर अनुशासन का घर्षण। प्रारंभिक बाधाओं के बाद भारी उद्योग, तकनीक व कठिन लक्ष्यों में अजेय विजय।"
  },
  "Mars+Rahu": {
    nameEn: "Angarak Yoga (Mars + Rahu)",
    nameHi: "अंगारक योग (मंगल + राहु)",
    tone: "intense",
    en: "Tremendous daring, risk appetite, and technical/surgical sharpness. Channel fiery impulses into sports, engineering, or bold ventures—avoid rash rage.",
    hi: "अदम्य साहस, तकनीक व शल्य चिकित्सा में निपुणता। अनावश्यक क्रोध, दुर्घटना व विवादों से सतर्क रहें।"
  },
  "Ketu+Mars": {
    nameEn: "Kuja-Ketu Precision Yoga (Mars + Ketu)",
    nameHi: "मंगल-केतु सूक्ष्म पराक्रम योग (मंगल + केतु)",
    tone: "intense",
    en: "Surgical precision, silent courage, and mastery in deep tech, medicine, or martial discipline. Temper sudden impatience or impulsive severance.",
    hi: "सटीक तकनीकी दक्षता, निर्भीकता व शोध में सफलता। अचानक क्रोध या जल्दबाजी में संबंध तोड़ने से बचें।"
  },
  "Jupiter+Mercury": {
    nameEn: "Budha-Guru Jnana Yoga (Mercury + Jupiter)",
    nameHi: "बुध-गुरु महाज्ञानी योग (बुध + गुरु)",
    tone: "auspicious",
    en: "Harmonizes analytical brilliance with expansive wisdom. Exceptional for strategy, finance, law, consulting, teaching, and articulate authorship.",
    hi: "व्यावहारिक तर्क व उच्च विवेक का मेल। कंसल्टेंसी, वित्त, कानून, शिक्षा व लेखन में असाधारण सम्मान।"
  },
  "Mercury+Venus": {
    nameEn: "Lakshmi-Narayan Yoga (Mercury + Venus)",
    nameHi: "लक्ष्मी-नारायण योग (बुध + शुक्र)",
    tone: "auspicious",
    en: "Famed wealth & elegance yoga granting diplomatic charm, commercial intelligence, creative luxury flair, and multi-channel income growth.",
    hi: "धन, वाक्-चातुर्य, कला व व्यापारिक सफलता देने वाला परम शुभ लक्ष्मी-नारायण राजयोग।"
  },
  "Mercury+Saturn": {
    nameEn: "Budha-Shani Niti Yoga (Mercury + Saturn)",
    nameHi: "बुध-शनि नीति व विश्लेषण योग (बुध + शनि)",
    tone: "mixed",
    en: "Deeply methodical, patient, detail-obsessed intellect ideal for software systems, accounting, law, research, and long-term business planning.",
    hi: "गहन विश्लेषणात्मक बुद्धि व धैर्यपूर्ण योजना निर्माण। सॉफ्टवेयर, कानून, लेखांकन व शोध में स्थायी सफलता।"
  },
  "Mercury+Rahu": {
    nameEn: "Jada / Tech-Genius Yoga (Mercury + Rahu)",
    nameHi: "बुध-राहु आधुनिक मेधा योग (बुध + राहु)",
    tone: "mixed",
    en: "Out-of-the-box computational wit, digital marketing genius, foreign trade knack, and rapid problem-solving; verify fine print and stay honest.",
    hi: "अत्याधुनिक तकनीक, डेटा साइंस, डिजिटल व्यवसाय व संचार में तीव्र प्रतिभा; पारदर्शिता व शांत मन बनाए रखें।"
  },
  "Ketu+Mercury": {
    nameEn: "Budha-Ketu Shodh Yoga (Mercury + Ketu)",
    nameHi: "बुध-केतु गहन शोध योग (बुध + केतु)",
    tone: "mixed",
    en: "Sharp pattern-recognition, mathematical intuition, and aptitude for coding, astrology, or diagnostics; avoid over-suspicion in communication.",
    hi: "गणित, कोडिंग, ज्योतिष व सूक्ष्म निदान में अद्भुत प्रज्ञा। संवाद में स्पष्टता व सहजता रखें।"
  },
  "Jupiter+Venus": {
    nameEn: "Dwi-Guru Yoga (Jupiter + Venus)",
    nameHi: "द्वि-गुरु वैभव योग (गुरु + शुक्र)",
    tone: "auspicious",
    en: "Unites spiritual wisdom with material grace. Brings refined wealth, education, cultural honor, and harmonious abundance when values stay balanced.",
    hi: "देवगुरु का ज्ञान व दैत्यगुरु का वैभव। उच्च शिक्षा, धन-समृद्धि, सुखद परिवार व जीवन में सुंदर संतुलन।"
  },
  "Jupiter+Saturn": {
    nameEn: "Brahma-Karma Yoga (Jupiter + Saturn)",
    nameHi: "गुरु-शनि धर्म-कर्म योग (गुरु + शनि)",
    tone: "auspicious",
    en: "Blends visionary wisdom with iron-clad execution. Creates ethical institution-builders, respected judges, senior leaders, and enduring legacy.",
    hi: "ज्ञान व कर्मयोग का महासंगम। स्थायी संस्था, उच्च पद, न्यायप्रिय नेतृत्व और दीर्घकालिक मान-सम्मान।"
  },
  "Jupiter+Rahu": {
    nameEn: "Guru-Chandal Yoga (Jupiter + Rahu)",
    nameHi: "गुरु-चांडाल योग (गुरु + राहु)",
    tone: "intense",
    en: "Questions orthodoxy to pioneer progressive reform, global education, or disruptive startups. Stay ethically anchored and revere genuine mentors.",
    hi: "रूढ़ियों को तोड़कर आधुनिक सुधार व नवाचार करने की शक्ति। नैतिक मूल्यों, गुरुओं व सत्यनिष्ठा से जुड़े रहें।"
  },
  "Jupiter+Ketu": {
    nameEn: "Ganesha / Moksha-Jnana Yoga (Jupiter + Ketu)",
    nameHi: "गुरु-केतु मोक्ष-ज्ञान योग (गुरु + केतु)",
    tone: "auspicious",
    en: "High spiritual maturity, intuitive philosophy, healing grace, and noble detachment from shallow ego games.",
    hi: "उच्च आध्यात्मिक चेतना, अंतर्ज्ञान, हीलिंग क्षमता व स्वार्थ से परे निष्काम ज्ञान की सिद्धि।"
  },
  "Saturn+Venus": {
    nameEn: "Shani-Shukra Sthira Vaibhav Yoga (Saturn + Venus)",
    nameHi: "शनि-शुक्र स्थायी वैभव योग (शनि + शुक्र)",
    tone: "auspicious",
    en: "Natural friends in Vedic astrology: discipline anchors luxury into lasting real estate, architecture, corporate wealth, and faithful long-term love.",
    hi: "अनुशासन व सौंदर्य की मित्रता। वास्तुकला, उद्योग व स्थायी संपत्ति का निर्माण और निष्ठावान दांपत्य सुख।"
  },
  "Rahu+Venus": {
    nameEn: "Shukra-Rahu Maya-Kala Yoga (Venus + Rahu)",
    nameHi: "शुक्र-राहु आकर्षण व कला योग (शुक्र + राहु)",
    tone: "intense",
    en: "Magnetic charisma, trendsetting media/fashion appeal, and luxury ambitions. Practice fidelity and financial moderation to bypass illusions.",
    hi: "तीव्र आकर्षण, ग्लैमर, मीडिया/फैशन व विलासिता की ओर खिंचाव। संबंधों में निष्ठा और खर्च में संयम आवश्यक।"
  },
  "Ketu+Venus": {
    nameEn: "Shukra-Ketu Tapasvi Love Yoga (Venus + Ketu)",
    nameHi: "शुक्र-केतु आत्मिक प्रेम योग (शुक्र + केतु)",
    tone: "mixed",
    en: "Seeks soulful, refined beauty over loud glamour. Inspires devotional art and deep selective love; express warmth openly to partners.",
    hi: "दिखावे से परे आत्मिक सौंदर्य व पवित्र प्रेम की खोज। कला-साधना में श्रेष्ठ; साथी को स्नेह खुलकर व्यक्त करें।"
  },
  "Rahu+Saturn": {
    nameEn: "Shrapit / Tapasvi Karma Yoga (Saturn + Rahu)",
    nameHi: "शनि-राहु तपस्वी कर्म योग (शनि + राहु)",
    tone: "challenging",
    en: "Heavy karmic tests demanding spotless ethics and patience, ultimately yielding rare mastery in complex engineering, law, tech, or global scale.",
    hi: "कठिन प्रारंभिक कर्म-परीक्षाएं, जो ईमानदारी व धैर्य से तपकर भारी तकनीक, कानून व वैश्विक स्तर पर अद्वितीय सफलता देती हैं।"
  },
  "Ketu+Saturn": {
    nameEn: "Shani-Ketu Vairagya Yoga (Saturn + Ketu)",
    nameHi: "शनि-केतु कर्म-वैराग्य योग (शनि + केतु)",
    tone: "mixed",
    en: "Deeply focused, minimalist worker drawn to specialized research, IT systems, occult wisdom, or selfless service free of boastfulness.",
    hi: "अंतर्मुखी, अनुशासित व गंभीर कर्मयोगी। विशिष्ट शोध, तकनीक, ध्यान व निस्वार्थ सेवा में गहरी सिद्धि।"
  }
};

function getPairKey(p1, p2) {
  return [p1, p2].sort().join("+");
}

function getDignityBoost(status = "") {
  const s = (status || "").toLowerCase();
  if (s.includes("exalted") || s.includes("उच्च")) return 18;
  if (s.includes("mool") || s.includes("मूल")) return 14;
  if (s.includes("own") || s.includes("स्व")) return 12;
  if (s.includes("friend") || s.includes("मित्र")) return 6;
  if (s.includes("debilitated") || s.includes("नीच")) return -14;
  if (s.includes("enemy") || s.includes("शत्रु")) return -7;
  return 0;
}

function isBeneficPlanet(p) {
  return p === "Jupiter" || p === "Venus" || p === "Mercury" || p === "Moon";
}

function lordPlacementVerdict(houseNum, lordName, lordHouse, lang) {
  const isHi = lang === "hi";
  const src = HOUSE_SHORT[houseNum];
  const dst = HOUSE_SHORT[lordHouse];
  const isDusthana = lordHouse === 6 || lordHouse === 8 || lordHouse === 12;
  const isKendraTrikona = [1, 4, 5, 7, 9, 10].includes(lordHouse);
  const pHi = PLANET_HI[lordName] || lordName;

  if (houseNum === lordHouse) {
    return isHi
      ? `भाव ${houseNum} के स्वामी ${pHi} स्वगृही होकर इसी भाव में विराजमान हैं—यह इस क्षेत्र को अत्यंत मजबूत व स्थिर बनाता है।`
      : `House ${houseNum} lord ${lordName} sits right in its own house—creating exceptional self-sustaining strength and stability.`;
  }
  if (isDusthana && ![6, 8, 12].includes(houseNum)) {
    return isHi
      ? `भाव ${houseNum} (${src.hi}) के स्वामी ${pHi} ${lordHouse}वें भाव (${dst.hi}) में स्थित हैं—परिणामों में कुछ संघर्ष, विलंब या स्थान परिवर्तन के बाद सफलता मिलती है।`
      : `House ${houseNum} (${src.en}) lord ${lordName} travels to House ${lordHouse} (${dst.en})—results unfold through problem-solving, patience, or foreign/transformative shifts.`;
  }
  if (isKendraTrikona) {
    return isHi
      ? `भाव ${houseNum} (${src.hi}) के स्वामी ${pHi} शुभ केंद्र/त्रिकोण भाव ${lordHouse} (${dst.hi}) में हैं—यह इस जीवन क्षेत्र को प्रत्यक्ष उन्नति व सुरक्षा देता है।`
      : `House ${houseNum} (${src.en}) lord ${lordName} sits in auspicious House ${lordHouse} (${dst.en})—linking ${src.en.toLowerCase()} directly to growth, luck, and tangible elevation.`;
  }
  return isHi
    ? `भाव ${houseNum} (${src.hi}) के स्वामी ${pHi} भाव ${lordHouse} (${dst.hi}) में स्थित हैं—दोनों क्षेत्रों के बीच सीधा कर्म संबंध बनता है।`
    : `House ${houseNum} (${src.en}) lord ${lordName} sits in House ${lordHouse} (${dst.en})—directly channeling ${src.en.toLowerCase()} outcomes through ${dst.en.toLowerCase()}.`;
}

function getScoreTier(score, isHi) {
  if (score >= 78) return { label: isHi ? "अति प्रबल व शुभ" : "Strong & Highly Auspicious", color: "#34D399" };
  if (score >= 62) return { label: isHi ? "अनुकूल व प्रगतिशील" : "Favorable & Growing", color: "#FDE68A" };
  if (score >= 48) return { label: isHi ? "संतुलित (प्रयास से उत्तम)" : "Balanced (Grows with Effort)", color: "#60A5FA" };
  return { label: isHi ? "परीक्षात्मक (उपाय हितकर)" : "Tested (Needs Strategy & Remedy)", color: "#FB923C" };
}

/**
 * Main entry point: generates per-house combinations, all active conjunction pairs,
 * and synthesized closest-to-reality predictions across 8 core life sectors.
 */
export function calculateKundliSynthesis({
  name = "Native",
  houses,
  planetData,
  planetHouseMap,
  drishtiAnalysis,
  ashtakavarga,
  shadbala,
  detailedDashas,
  atmakaraka,
  marriagePrediction,
  nadiMarriage,
  liveTransits,
  lang = "en"
}) {
  const isHi = lang === "hi";
  if (!houses || !planetData) return null;

  const pMap = planetHouseMap || {};
  const allConjunctionPairs = [];
  const houseCombinations = {};

  // ── PART 1: ALL 12 HOUSES — PLANET COMBINATIONS + LORD + DRISHTI + SAV ──
  for (let h = 1; h <= 12; h++) {
    const hObj = houses[h] || {};
    const occupants = hObj.planets || [];
    const lord = hObj.lord || "Sun";
    const lordHouse = pMap[lord] || planetData[lord]?.house || 1;
    const lordStatus = planetData[lord]?.status || "";
    const savBindus = ashtakavarga?.houses?.[h]?.bindus ?? 28;
    const hDrishti = drishtiAnalysis?.byHouse?.[h] || null;
    const fullIncoming = hDrishti ? hDrishti.incomingAspects.filter(a => a.pct === 100) : [];

    // Generate all pairwise combinations inside this house
    const pairCombos = [];
    for (let i = 0; i < occupants.length; i++) {
      for (let j = i + 1; j < occupants.length; j++) {
        const key = getPairKey(occupants[i], occupants[j]);
        const meta = PAIR_YUTIS[key];
        if (meta) {
          const entry = {
            house: h,
            houseTitle: isHi ? HOUSE_SHORT[h].hi : HOUSE_SHORT[h].en,
            planets: [occupants[i], occupants[j]],
            name: isHi ? meta.nameHi : meta.nameEn,
            tone: meta.tone,
            meaning: isHi ? meta.hi : meta.en
          };
          pairCombos.push(entry);
          allConjunctionPairs.push(entry);
        }
      }
    }

    // Score calculation (baseline 55)
    let score = 55;
    score += Math.round((savBindus - 28) * 1.6);
    score += Math.round(getDignityBoost(lordStatus) * 0.6);
    if ([1, 4, 5, 7, 9, 10, 11].includes(lordHouse)) score += 6;
    if ([6, 8, 12].includes(lordHouse) && ![6, 8, 12].includes(h)) score -= 7;

    occupants.forEach(p => {
      score += Math.round(getDignityBoost(planetData[p]?.status) * 0.45);
      if (isBeneficPlanet(p)) score += 5;
      else if (p === "Saturn" || p === "Rahu" || p === "Mars") score -= 2;
    });

    fullIncoming.forEach(a => {
      if (a.fromPlanet === "Jupiter") score += 9;
      else if (a.fromPlanet === "Venus" || a.fromPlanet === "Mercury" || a.fromPlanet === "Moon") score += 4;
      else if (a.fromPlanet === "Saturn" || a.fromPlanet === "Rahu") score -= 4;
    });

    score = Math.max(28, Math.min(96, score));
    const tier = getScoreTier(score, isHi);

    // Closest-to-reality synthesis sentence for this house
    const lordText = lordPlacementVerdict(h, lord, lordHouse, lang);
    let comboSummary = "";
    if (occupants.length === 0) {
      comboSummary = isHi
        ? `इस भाव में कोई ग्रह नहीं बैठा है। अतः इसका वास्तविक फल इसके स्वामी ${PLANET_HI[lord] || lord} (भाव ${lordHouse}), पड़ने वाली पूर्ण दृष्टियों (${fullIncoming.length}) और ${savBindus} अष्टकवर्ग बिंदुओं से तय होगा।`
        : `No planet occupies this house directly. Its real-world results are governed by Lord ${lord} (in House ${lordHouse}), ${fullIncoming.length} full incoming aspect(s), and ${savBindus} SAV bindus.`;
    } else if (occupants.length === 1) {
      const p = occupants[0];
      const st = planetData[p]?.status || "";
      comboSummary = isHi
        ? `${PLANET_HI[p] || p} (${st}) अकेले इस भाव को एकाग्र ऊर्जा दे रहे हैं, जिससे बिना टकराव के स्पष्ट फल मिलता है।`
        : `${p} (${st}) acts independently here, channeling focused, unconflicted planetary energy into House ${h}.`;
    } else if (occupants.length === 2) {
      comboSummary = isHi
        ? `द्वि-ग्रह युति (${occupants.map(p => PLANET_HI[p] || p).join(" + ")}): ${pairCombos[0]?.meaning || ""}`
        : `Two-planet conjunction (${occupants.join(" + ")}): ${pairCombos[0]?.meaning || ""}`;
    } else {
      const stelliumLabel = occupants.length === 3 ? (isHi ? "त्रि-ग्रह योग (Stellium)" : "3-Planet Stellium") : (isHi ? `${occupants.length}-ग्रह महायुति (Stellium)` : `${occupants.length}-Planet Stellium`);
      comboSummary = isHi
        ? `${stelliumLabel} (${occupants.map(p => PLANET_HI[p] || p).join(" + ")}): इस भाव में जीवन की सर्वाधिक ऊर्जा केंद्रित है, जिसके ${pairCombos.length} सक्रिय ग्रह-युग्म साथ मिलकर बहुआयामी परिणाम देते हैं।`
        : `${stelliumLabel} (${occupants.join(" + ")}): A powerhouse concentration of karma creating ${pairCombos.length} simultaneous planetary pairings driving major life themes here.`;
    }

    const drishtiNote = fullIncoming.length > 0
      ? (isHi
          ? ` साथ ही ${fullIncoming.map(a => `${a.fromPlanetHi} (100%)`).join(", ")} की पूर्ण दृष्टि इसे सक्रिय बना रही है।`
          : ` Reinforced by full 100% Drishti from ${fullIncoming.map(a => a.fromPlanet).join(", ")}.`)
      : "";

    houseCombinations[h] = {
      house: h,
      title: isHi ? HOUSE_SHORT[h].hi : HOUSE_SHORT[h].en,
      sign: hObj.sign || "",
      signSanskrit: hObj.signSanskrit || "",
      lord,
      lordHi: PLANET_HI[lord] || lord,
      lordHouse,
      lordStatus,
      occupants,
      isStellium: occupants.length >= 3,
      pairCombos,
      fullIncomingCount: fullIncoming.length,
      fullIncomingNames: fullIncoming.map(a => ({ planet: a.fromPlanet, planetHi: a.fromPlanetHi, color: a.fromColor })),
      savBindus,
      score,
      tierLabel: tier.label,
      tierColor: tier.color,
      lordVerdict: lordText,
      synthesis: comboSummary + drishtiNote
    };
  }

  // ── PART 2: 8 REAL-LIFE SECTOR SYNTHESIZED PREDICTIONS ──
  const activeMaha = detailedDashas?.activeMahadasha?.lord || "";
  const activeAntar = detailedDashas?.currentActiveAntardasha?.antardashaLord || "";
  const dashaLabelEn = activeMaha ? `${activeMaha}–${activeAntar || activeMaha} Dasha` : "Active Dasha";
  const dashaLabelHi = activeMaha ? `${PLANET_HI[activeMaha] || activeMaha}–${PLANET_HI[activeAntar || activeMaha] || activeAntar} दशा` : "सक्रिय दशा";
  const akPlanet = atmakaraka?.primary?.atmakaraka?.planet || "";
  const amkEntry = atmakaraka?.primary?.charaKarakas?.find(c => c.code === "AmK");
  const dkEntry = atmakaraka?.primary?.charaKarakas?.find(c => c.code === "DK");

  const avgHouses = (hList) => {
    const sum = hList.reduce((acc, h) => acc + (houseCombinations[h]?.score || 55), 0);
    return Math.round(sum / hList.length);
  };

  const getPairsInHouses = (hList) => allConjunctionPairs.filter(p => hList.includes(p.house));

  const makeSectorFactors = (hList, extra = []) => {
    const base = hList.map(h => {
      const hc = houseCombinations[h];
      return isHi
        ? `भाव ${h} (${hc.savBindus}V · ${hc.occupants.length > 0 ? hc.occupants.map(p => PLANET_HI[p] || p).join("+") : "खाली"})`
        : `H${h} (${hc.savBindus}B · ${hc.occupants.length > 0 ? hc.occupants.join("+") : "Empty"})`;
    });
    return [...base, ...extra].slice(0, 5);
  };

  const careerScore = avgHouses([10, 6, 11]);
  const careerPairs = getPairsInHouses([10, 6, 11, 1]);
  const h10 = houseCombinations[10];

  const wealthScore = avgHouses([2, 11, 4]);
  const wealthPairs = getPairsInHouses([2, 11, 5, 9]);
  const h2 = houseCombinations[2];
  const h11 = houseCombinations[11];

  const eduScore = avgHouses([4, 5, 9]);
  const eduPairs = getPairsInHouses([4, 5, 9]);

  const marriageScore = nadiMarriage?.topWindow?.probability
    ? Math.round((avgHouses([7, 5, 2]) + nadiMarriage.topWindow.probability) / 2)
    : avgHouses([7, 5, 2]);
  const h7 = houseCombinations[7];

  const healthScore = avgHouses([1, 6, 8]);
  const familyScore = avgHouses([2, 4, 9]);
  const foreignScore = avgHouses([9, 12, 3]);
  const spiritScore = avgHouses([9, 12, 8]);

  const SECTOR_META = {
    career:       { houses: [10, 11, 6], significators: ["Saturn", "Sun", "Jupiter"] },
    wealth:       { houses: [2, 11, 4],  significators: ["Jupiter", "Venus", "Mercury"] },
    education:    { houses: [4, 5, 9],   significators: ["Mercury", "Jupiter", "Moon"] },
    marriage:     { houses: [7, 5, 2],   significators: ["Venus", "Jupiter", "Moon"] },
    health:       { houses: [1, 6, 8],   significators: ["Sun", "Moon", "Mars"] },
    family:       { houses: [2, 4, 9],   significators: ["Moon", "Jupiter", "Venus"] },
    foreign:      { houses: [9, 12, 3],  significators: ["Rahu", "Saturn", "Jupiter"] },
    spirituality: { houses: [9, 12, 8],  significators: ["Ketu", "Jupiter", "Saturn"] }
  };

  const buildCausalBasis = (sectorId) => {
    const meta = SECTOR_META[sectorId] || { houses: [1], significators: ["Sun", "Moon", "Jupiter"] };
    const natalFactors = [];
    const transitByPlanet = liveTransits?.byPlanet || {};
    const transitDate = liveTransits?.dateFormatted || new Date().toLocaleDateString(isHi ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });

    // 1. Natal House Lords + Nakshatra + Pada + Degree + SAV + Drishti
    meta.houses.forEach(hn => {
      const hc = houseCombinations[hn];
      if (!hc) return;
      const lordPd = planetData[hc.lord];
      const nakTxt = lordPd?.nakshatra
        ? (isHi ? `${lordPd.nakshatraHi || lordPd.nakshatra} (चरण ${lordPd.pada || 1})` : `${lordPd.nakshatra} Pada ${lordPd.pada || 1}`)
        : "";
      const degTxt = lordPd?.formattedDegree ? ` ${lordPd.formattedDegree}` : "";
      natalFactors.push(
        isHi
          ? `भाव ${hn} स्वामी ${hc.lordHi} → भाव ${hc.lordHouse}${degTxt}${nakTxt ? ` · ${nakTxt}` : ""} (${hc.savBindus} बिंदु)`
          : `H${hn} lord ${hc.lord} → H${hc.lordHouse}${degTxt}${nakTxt ? ` · ${nakTxt}` : ""} (${hc.savBindus}B)`
      );
      if (hc.pairCombos?.length > 0) {
        natalFactors.push(
          isHi ? `युति योग (भाव ${hn}): ${hc.pairCombos[0].name}` : `Yuti (H${hn}): ${hc.pairCombos[0].name}`
        );
      }
      if (hc.fullIncomingCount > 0) {
        const aspNames = hc.fullIncomingNames.map(x => isHi ? x.planetHi : x.planet).join(", ");
        natalFactors.push(
          isHi ? `भाव ${hn} पर १००% दृष्टि: ${aspNames}` : `100% Drishti on H${hn}: ${aspNames}`
        );
      }
    });

    // 2. Key Significators' Natal Nakshatra + Today's Live Transit (Gochara)
    const transitFactors = [];
    const uniqueSigs = [...new Set([...meta.significators, ...(houseCombinations[meta.houses[0]]?.lord ? [houseCombinations[meta.houses[0]].lord] : [])])];
    uniqueSigs.slice(0, 4).forEach(pName => {
      const tr = transitByPlanet[pName];
      if (!tr) return;
      const pHi = PLANET_HI[pName] || pName;
      transitFactors.push({
        planet: pName,
        label: isHi
          ? `${pHi}: ${tr.signHi} ${tr.formattedDegree} · ${tr.nakshatraHi} चरण ${tr.pada} (चंद्र से भाव ${tr.houseFromMoon} / लग्न से ${tr.houseFromAsc})`
          : `${pName}: ${tr.currentSign} ${tr.formattedDegree} · ${tr.nakshatra} Pada ${tr.pada} (H${tr.houseFromMoon} Moon / H${tr.houseFromAsc} Lagna)`,
        isFavorable: tr.isFavorable
      });
    });

    // 3. Active Dasha trigger + natal Nakshatra of Mahadasha lord
    const mahaPd = activeMaha ? planetData[activeMaha] : null;
    const mahaNak = mahaPd?.nakshatra
      ? (isHi ? `${mahaPd.nakshatraHi || mahaPd.nakshatra} चरण ${mahaPd.pada || 1}` : `${mahaPd.nakshatra} Pada ${mahaPd.pada || 1}`)
      : "";
    const dashaFactor = isHi
      ? `सक्रिय दशा: ${dashaLabelHi}${mahaPd ? ` (महादशा स्वामी भाव ${mahaPd.house}${mahaNak ? `, ${mahaNak}` : ""})` : ""}`
      : `Active Dasha: ${dashaLabelEn}${mahaPd ? ` (MD lord in H${mahaPd.house}${mahaNak ? `, ${mahaNak}` : ""})` : ""}`;

    // 4. Plain-language causal synthesis
    const primaryH = houseCombinations[meta.houses[0]];
    const primaryLordPd = primaryH ? planetData[primaryH.lord] : null;
    const primaryTr = transitByPlanet[meta.significators[0]];
    const secondTr = transitByPlanet[meta.significators[1]];
    const whyText = isHi
      ? `क्योंकि आपकी कुंडली में ${meta.houses[0]}वें भाव के स्वामी ${primaryH?.lordHi || ""} भाव ${primaryH?.lordHouse || 1}${primaryLordPd?.nakshatraHi ? ` (${primaryLordPd.nakshatraHi} चरण ${primaryLordPd.pada || 1})` : ""} में हैं, सक्रिय दशा ${dashaLabelHi} चल रही है, और आज (${transitDate}) गोचर में ${primaryTr ? `${primaryTr.planetHi} ${primaryTr.signHi} (${primaryTr.nakshatraHi} चरण ${primaryTr.pada}, चंद्र से भाव ${primaryTr.houseFromMoon})` : ""}${secondTr ? ` व ${secondTr.planetHi} ${secondTr.signHi} (${secondTr.nakshatraHi} चरण ${secondTr.pada})` : ""} स्थित हैं — इसलिए ये संभावनाएं और परिणाम बन रहे हैं।`
      : `Because your natal H${meta.houses[0]} lord ${primaryH?.lord || ""} sits in H${primaryH?.lordHouse || 1}${primaryLordPd?.nakshatra ? ` (${primaryLordPd.nakshatra} Pada ${primaryLordPd.pada || 1})` : ""}, your active period is ${dashaLabelEn}, and today (${transitDate}) live Gochara places ${primaryTr ? `${primaryTr.planet} in ${primaryTr.currentSign} (${primaryTr.nakshatra} Pada ${primaryTr.pada}, H${primaryTr.houseFromMoon} from Moon)` : ""}${secondTr ? ` and ${secondTr.planet} in ${secondTr.currentSign} (${secondTr.nakshatra} Pada ${secondTr.pada})` : ""} — these specific possibilities are forming.`;

    return {
      transitDate,
      natalFactors: natalFactors.slice(0, 5),
      transitFactors,
      dashaFactor,
      whyText
    };
  };

  const buildSector = (id, icon, titleEn, titleHi, score, factors, realityEn, realityHi, strengthEn, strengthHi, watchEn, watchHi, actionEn, actionHi) => {
    const tier = getScoreTier(score, isHi);
    return {
      id,
      icon,
      title: isHi ? titleHi : titleEn,
      score,
      tierLabel: tier.label,
      tierColor: tier.color,
      factors,
      prediction: isHi ? realityHi : realityEn,
      strength: isHi ? strengthHi : strengthEn,
      watchOut: isHi ? watchHi : watchEn,
      action: isHi ? actionHi : actionEn,
      causalBasis: buildCausalBasis(id)
    };
  };

  const sectorPredictions = [
    buildSector(
      "career", "💼",
      "Career, Authority & Public Rise", "करियर, पद-प्रतिष्ठा व आजीविका",
      careerScore,
      makeSectorFactors([10, 11, 6], [
        amkEntry ? (isHi ? `अमात्यकारक: ${PLANET_HI[amkEntry.planet] || amkEntry.planet}` : `AmK: ${amkEntry.planet}`) : "",
        isHi ? dashaLabelHi : dashaLabelEn
      ].filter(Boolean)),
      `${name}'s 10th house (${h10.sign}) is ruled by ${h10.lord} in House ${h10.lordHouse} with ${h10.savBindus} SAV bindus. ${careerPairs.length > 0 ? `Key combination ${careerPairs[0].name} actively shapes your career trajectory.` : `Your career unfolds primarily through your 10th lord's placement in House ${h10.lordHouse}.`} ${h10.fullIncomingCount > 0 ? `Strong 100% Drishti from ${h10.fullIncomingNames.map(x => x.planet).join(", ")} directly accelerates visibility.` : ""} During your current ${dashaLabelEn}, focus on autonomous responsibility and measurable results.`,
      `${name} जी, आपका दशम भाव (${h10.signSanskrit}) ${h10.lordHi} के अधीन है जो भाव ${h10.lordHouse} में हैं (${h10.savBindus} बिंदु)। ${careerPairs.length > 0 ? `सक्रिय योग '${careerPairs[0].name}' आपके करियर की दिशा तय कर रहा है।` : `आपका कर्म क्षेत्र मुख्यतः दशमेश की भाव ${h10.lordHouse} स्थिति से संचालित होता है।`} ${h10.fullIncomingCount > 0 ? `${h10.fullIncomingNames.map(x => x.planetHi).join(", ")} की पूर्ण दृष्टि आपको सार्वजनिक पहचान देती है।` : ""} वर्तमान ${dashaLabelHi} में स्पष्ट लक्ष्य व अनुशासित कार्य से बड़ा उत्थान होगा।`,
      `Strongest momentum comes from ${amkEntry ? amkEntry.planet : h10.lord}-aligned roles and ${h10.savBindus >= 28 ? "high institutional backing" : "self-built expertise"}.`,
      `${amkEntry ? (PLANET_HI[amkEntry.planet] || amkEntry.planet) : h10.lordHi} के अनुरूप कार्यक्षेत्र व ${h10.savBindus >= 28 ? "संस्थागत सहयोग" : "स्व-अर्जित विशेषज्ञता"} आपकी सबसे बड़ी शक्ति है।`,
      `Avoid impatient job switches or authority clashes when ${activeMaha || h10.lord} periods test endurance.`,
      `अधीर होकर कार्यक्षेत्र बदलने या वरिष्ठों से अहंकार के टकराव से बचें।`,
      `Align key decisions with your Amatyakaraka (${amkEntry?.planet || h10.lord}) and honor Sun/Saturn discipline every morning.`,
      `अमात्यकारक (${amkEntry ? (PLANET_HI[amkEntry.planet] || amkEntry.planet) : h10.lordHi}) के अनुरूप कार्य करें और सूर्योदय की दिनचर्या रखें।`
    ),
    buildSector(
      "wealth", "💰",
      "Wealth, Savings & Asset Growth", "धन, संचित संपत्ति व आर्थिक समृद्धि",
      wealthScore,
      makeSectorFactors([2, 11, 4], [
        isHi ? `कुल धन बिंदु: ${h2.savBindus + h11.savBindus}` : `H2+H11 Bindus: ${h2.savBindus + h11.savBindus}`
      ]),
      `Your wealth axis combines 2nd lord ${h2.lord} (in H${h2.lordHouse}) and 11th lord ${h11.lord} (in H${h11.lordHouse}), holding ${h2.savBindus + h11.savBindus} combined SAV bindus (balanced benchmark: 56). ${wealthPairs.length > 0 ? `Active ${wealthPairs[0].name} gives distinctive financial opportunities.` : `Consistent multi-stream saving yields steady compounding.`} Real estate and disciplined equity/long-term assets suit you far better than impulsive speculation.`,
      `आपका धन योग द्वितीयेश ${h2.lordHi} (भाव ${h2.lordHouse}) और एकादशेश ${h11.lordHi} (भाव ${h11.lordHouse}) के संयोजन से बना है (${h2.savBindus + h11.savBindus} संयुक्त बिंदु; संतुलित मानक ५६)। ${wealthPairs.length > 0 ? `सक्रिय '${wealthPairs[0].name}' धन के विशिष्ट अवसर लाता है।` : `नियमित बचत व निवेश से स्थायी समृद्धि बनेगी।`} जोखिम भरे शॉर्टकट से अधिक अचल संपत्ति व दीर्घकालिक निवेश अनुकूल रहेंगे।`,
      h2.savBindus + h11.savBindus >= 56 ? "Above-average financial magnetism and strong compounding potential." : "Reliable self-made income strengthened through structured budgeting.",
      h2.savBindus + h11.savBindus >= 56 ? "उच्च धन आकर्षण व स्थायी संपत्ति निर्माण का प्रबल योग।" : "अनुशासित बचत व परिश्रम से मजबूत आत्मनिर्भर धन निर्माण।",
      "Curb emotional lending or unplanned lifestyle expenses during Mars/Rahu activations.",
      "भावुकता में उधार देने और अनियोजित दिखावे वाले खर्च पर नियंत्रण रखें।",
      "Automate monthly long-term savings and perform Thursday charity aligned with Jupiter/Lakshmi.",
      "मासिक बचत को स्वचालित रखें और गुरुवार को पीले अन्न या फल का दान करें।"
    ),
    buildSector(
      "education", "🎓",
      "Education, Intellect & Skill Mastery", "शिक्षा, बुद्धि व कौशल निपुणता",
      eduScore,
      makeSectorFactors([4, 5, 9], [
        isHi ? `बुध: भाव ${pMap.Mercury || planetData.Mercury?.house || 1}` : `Mercury: H${pMap.Mercury || planetData.Mercury?.house || 1}`
      ]),
      `With 5th house (${houseCombinations[5].sign}) ruled by ${houseCombinations[5].lord} in House ${houseCombinations[5].lordHouse}, your learning thrives through ${eduPairs.length > 0 ? eduPairs[0].name : `applied problem-solving and ${houseCombinations[5].lord}-driven inquiry`}. Continuous upskilling, mentorship, and certification dramatically outperform passive rote study in your chart.`,
      `पंचम भाव (${houseCombinations[5].signSanskrit}) के स्वामी ${houseCombinations[5].lordHi} (भाव ${houseCombinations[5].lordHouse}) होने से आपकी बुद्धि ${eduPairs.length > 0 ? `'${eduPairs[0].name}' के प्रभाव में` : "व्यावहारिक विश्लेषण व स्वाध्याय द्वारा"} खिलती है। निरंतर नए कौशल सीखना आपके जीवन का सबसे बड़ा हथियार है।`,
      "Sharp pattern recognition, adaptable intellect, and strong retention when genuinely interested.",
      "तीक्ष्ण विश्लेषण शक्ति, व्यावहारिक समझ व रुचि के विषय में अद्भुत पकड़।",
      "Avoid scattering attention across too many unfinished topics at once.",
      "एक साथ कई अधूरे विषयों में ऊर्जा बिखेरने से बचें।",
      "Strengthen Mercury/Jupiter clarity via daily reading, structured notes, and morning silence.",
      "नियमित स्वाध्याय, लिखकर अभ्यास और प्रातः शांत ध्यान से एकाग्रता बढ़ाएं।"
    ),
    buildSector(
      "marriage", "❤️",
      "Love, Marriage & Life Partnership", "प्रेम, विवाह व दांपत्य सामंजस्य",
      marriageScore,
      makeSectorFactors([7, 5, 2], [
        dkEntry ? (isHi ? `दारकारक: ${PLANET_HI[dkEntry.planet] || dkEntry.planet}` : `DK: ${dkEntry.planet}`) : "",
        nadiMarriage?.topWindow ? (isHi ? `नाड़ी योग: ${nadiMarriage.topWindow.rangeHi}` : `Nadi: ${nadiMarriage.topWindow.rangeEn}`) : ""
      ].filter(Boolean)),
      `7th house (${h7.sign}) is governed by ${h7.lord} in House ${h7.lordHouse}${dkEntry ? `, with Darakaraka ${dkEntry.planet} in House ${dkEntry.house}` : ""}. ${marriagePrediction?.loveVsArrange?.type ? `Marriage tendency: ${marriagePrediction.loveVsArrange.type}.` : ""} ${nadiMarriage?.topWindow ? `Nadi double-transit peaks around ${nadiMarriage.topWindow.rangeEn} (${nadiMarriage.topWindow.probability}% lock).` : ""} ${h7.fullIncomingCount > 0 ? `Key aspects on H7 from ${h7.fullIncomingNames.map(x => x.planet).join(", ")} strongly define partner dynamics.` : ""}`,
      `सप्तम भाव (${h7.signSanskrit}) के स्वामी ${h7.lordHi} भाव ${h7.lordHouse} में हैं${dkEntry ? ` तथा दारकारक ${PLANET_HI[dkEntry.planet] || dkEntry.planet} (भाव ${dkEntry.house}) हैं` : ""}। ${marriagePrediction?.loveVsArrange?.type ? `विवाह स्वरूप: ${marriagePrediction.loveVsArrange.type}।` : ""} ${nadiMarriage?.topWindow ? `नाड़ी द्वि-गोचर का श्रेष्ठ समय: ${nadiMarriage.topWindow.rangeHi} (${nadiMarriage.topWindow.probability}%)।` : ""}`,
      "Deep long-term loyalty develops once communication stays honest and mutually respectful.",
      "ईमानदार संवाद व परस्पर सम्मान से दांपत्य जीवन अत्यंत मधुर व स्थायी होता है।",
      "Watch ego reactions, silent treatment, or outside interference during intense Mars/Saturn phases.",
      "अहंकार, चुप्पी (Cold War) व बाहरी लोगों के हस्तक्षेप से संबंधों को बचाएं।",
      "Honor Shiva-Parvati / Gauri-Shankar prayers and align partner decisions with your Darakaraka qualities.",
      "सोमवार को शिव-पार्वती पूजन करें और जीवनसाथी के प्रति विनम्रता व धैर्य रखें।"
    ),
    buildSector(
      "health", "🌿",
      "Health, Vitality & Mental Equilibrium", "स्वास्थ्य, रोग-प्रतिरोधक क्षमता व मन",
      healthScore,
      makeSectorFactors([1, 6, 8], [
        isHi ? `सूर्य: भाव ${pMap.Sun || planetData.Sun?.house || 1}` : `Sun: H${pMap.Sun || planetData.Sun?.house || 1}`,
        isHi ? `चंद्र: भाव ${pMap.Moon || planetData.Moon?.house || 1}` : `Moon: H${pMap.Moon || planetData.Moon?.house || 1}`
      ]),
      `Your vitality rests on 1st lord ${houseCombinations[1].lord} (in H${houseCombinations[1].lordHouse}) and Moon (${planetData.Moon?.sign || ""}). ${houseCombinations[6].fullIncomingCount > 0 ? `House 6 receives full Drishti from ${houseCombinations[6].fullIncomingNames.map(x => x.planet).join(", ")}, making daily lifestyle discipline your finest shield.` : `Consistent sleep, clean food, and breathwork preserve high stamina across seasons.`}`,
      `आपकी शारीरिक ऊर्जा लग्नेश ${houseCombinations[1].lordHi} (भाव ${houseCombinations[1].lordHouse}) व चंद्रमा (${planetData.Moon?.signSanskrit || ""}) पर आधारित है। ${houseCombinations[6].fullIncomingCount > 0 ? `छठे भाव पर ${houseCombinations[6].fullIncomingNames.map(x => x.planetHi).join(", ")} की पूर्ण दृष्टि है, इसलिए नियमित व्यायाम व दिनचर्या आपका सर्वोत्तम रक्षा कवच है।` : `संतुलित आहार, समय पर नींद व प्राणायाम आपको दीर्घकालिक आरोग्य प्रदान करेंगे।`}`,
      "Good baseline resilience and strong recovery capacity when routines stay regular.",
      "नियमित दिनचर्या रखने पर उत्कृष्ट रोग-प्रतिरोधक क्षमता व त्वरित स्वास्थ्य लाभ।",
      "Stress-triggered sleep disruption, digestion sensitivity, or ignoring minor fatigue signals.",
      "अत्यधिक मानसिक तनाव से अनिद्रा, पाचन असंतुलन व थकान को अनदेखा न करें।",
      "Practice 15 minutes of Pranayama/morning sunlight daily and keep dinner light and early.",
      "नित्य प्रातः १५ मिनट प्राणायाम व सूर्य दर्शन करें और रात्रि का भोजन हल्का रखें।"
    ),
    buildSector(
      "family", "🏡",
      "Family, Home, Property & Parents", "परिवार, गृह सुख, भूमि-वाहन व माता-पिता",
      familyScore,
      makeSectorFactors([2, 4, 9]),
      `Domestic happiness stems from 4th lord ${houseCombinations[4].lord} (in H${houseCombinations[4].lordHouse}) and 2nd lord ${h2.lord} (in H${h2.lordHouse}). You value a dignified, secure home base; investing in property or improving parental care brings rapid emotional peace and karmic blessing.`,
      `गृह व पारिवारिक सुख चतुर्थेश ${houseCombinations[4].lordHi} (भाव ${houseCombinations[4].lordHouse}) और द्वितीयेश ${h2.lordHi} (भाव ${h2.lordHouse}) से नियंत्रित है। माता-पिता का आदर व स्वयं का सुरक्षित घर आपके मन को गहरी शांति व सौभाग्य देता है।`,
      "Steady capacity to build a respected family sanctuary and lasting fixed assets.",
      "सुदृढ़ पारिवारिक आधार, सम्मान व अचल संपत्ति निर्माण की अच्छी क्षमता।",
      "Avoid carrying workplace stress into home discussions or blunt speech with elders.",
      "कार्यक्षेत्र का तनाव घर में न लाएं और बड़ों से विनम्र संवाद बनाए रखें।",
      "Maintain warm weekly connection with parents and keep the North-East zone of your home clean and bright.",
      "माता-पिता का आशीर्वाद लें और घर के ईशान कोण (North-East) को स्वच्छ व प्रकाशित रखें।"
    ),
    buildSector(
      "foreign", "✈️",
      "Foreign Travel, Relocation & Global Reach", "विदेश यात्रा, स्थान परिवर्तन व वैश्विक विस्तार",
      foreignScore,
      makeSectorFactors([9, 12, 3], [
        isHi ? `राहु: भाव ${pMap.Rahu || planetData.Rahu?.house || 1}` : `Rahu: H${pMap.Rahu || planetData.Rahu?.house || 1}`
      ]),
      `Your global axis links 9th lord ${houseCombinations[9].lord} (H${houseCombinations[9].lordHouse}), 12th lord ${houseCombinations[12].lord} (H${houseCombinations[12].lordHouse}), and Rahu in House ${pMap.Rahu || planetData.Rahu?.house || 1}. Relocation, MNC projects, or working across distant cities/cultures meaningfully boosts your income and perspective.`,
      `नवमेश ${houseCombinations[9].lordHi} (भाव ${houseCombinations[9].lordHouse}), द्वादशेश ${houseCombinations[12].lordHi} (भाव ${houseCombinations[12].lordHouse}) और भाव ${pMap.Rahu || planetData.Rahu?.house || 1} में राहु आपके लिए दूर के शहरों, मल्टीनेशनल कंपनियों या विदेश से लाभ के द्वार खोलते हैं।`,
      "Strong adaptability to unfamiliar environments, cross-border teams, and digital global work.",
      "नए वातावरण, दूरस्थ परियोजनाओं व वैश्विक टीमों के साथ सहज अनुकूलन।",
      "Plan travel documents, visas, and finances carefully during retrograde Mercury/Saturn phases.",
      "यात्रा, वीजा व बड़े स्थान परिवर्तन से पूर्व दस्तावेजों की पूरी जांच रखें।",
      "Stay grounded to ancestral roots while embracing bold international or remote opportunities.",
      "अपनी जड़ों से जुड़े रहते हुए आधुनिक व अंतरराष्ट्रीय अवसरों का लाभ उठाएं।"
    ),
    buildSector(
      "spirituality", "🕉️",
      "Spirituality, Karma & Soul Purpose", "अध्यात्म, पूर्व-पुण्य व आत्मिक उद्देश्य",
      spiritScore,
      makeSectorFactors([9, 12, 8], [
        akPlanet ? (isHi ? `आत्मकारक: ${PLANET_HI[akPlanet] || akPlanet}` : `AK: ${akPlanet}`) : ""
      ].filter(Boolean)),
      `Guided by Atmakaraka ${akPlanet || "Jupiter"} and 9th/12th house synergy, your soul evolves most deeply when material ambition is paired with ethical duty, selfless service, and honest introspection. You are not meant for empty ritualism—lived integrity is your highest Yoga.`,
      `आत्मकारक ${akPlanet ? (PLANET_HI[akPlanet] || akPlanet) : "बृहस्पति"} एवं नवम-द्वादश भाव के संयोग से आपकी आत्मा भौतिक सफलता के साथ धर्म, सेवा व आत्म-चिंतन में परम शांति पाती है। दिखावटी कर्मकांड से अधिक सच्चा सदाचार ही आपकी सबसे बड़ी सिद्धि है।`,
      "Natural resilience and deep philosophical clarity during major life turning points.",
      "कठिन समय में भी आंतरिक विवेक, आशावाद और ईश्वरीय संबल की अनुभूति।",
      "Avoid spiritual pride or isolating yourself from family duties.",
      "आध्यात्मिक अहंकार या पारिवारिक दायित्वों से पलायन करने से बचें।",
      "Honor your Atmakaraka daily duties and dedicate 10 minutes of quiet mantra/meditation each morning.",
      "आत्मकारक के जीवन नियमों का पालन करें व नित्य प्रातः १० मिनट ध्यान-मंत्र साधना करें।"
    )
  ];

  // Overall Chart Realism Summary
  const overallScore = Math.round(sectorPredictions.reduce((a, s) => a + s.score, 0) / sectorPredictions.length);
  const strongestSectors = [...sectorPredictions].sort((a, b) => b.score - a.score).slice(0, 2);
  const growthSectors = [...sectorPredictions].sort((a, b) => a.score - b.score).slice(0, 2);

  return {
    overallScore,
    overallTier: getScoreTier(overallScore, isHi),
    strongestSectors: strongestSectors.map(s => ({ id: s.id, title: s.title, score: s.score, icon: s.icon })),
    growthSectors: growthSectors.map(s => ({ id: s.id, title: s.title, score: s.score, icon: s.icon })),
    allConjunctionPairs,
    houseCombinations,
    sectorPredictions,
    liveTransits: liveTransits || null
  };
}
