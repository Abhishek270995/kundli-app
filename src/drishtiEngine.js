/**
 * ─────────────────────────────────────────────────────────────────────────────
 * BRIHAT PARASHARA HORA SHASTRA — GRAHA DRISHTI (PLANETARY ASPECTS) ENGINE
 * ─────────────────────────────────────────────────────────────────────────────
 * Computes:
 * 1. Exact houses aspected by every planet (Sun through Ketu).
 * 2. Authentic BPHS Drishti Strength:
 *    - 100% (4 Padas / 60 Virupas — Purna / Vishesh Drishti)
 *    -  75% (3 Padas / 45 Virupas — Tripada Drishti: 4th/8th for non-Mars)
 *    -  50% (2 Padas / 30 Virupas — Ardha Drishti: 5th/9th for non-Jup/Nodes)
 *    -  25% (1 Pada  / 15 Virupas — Pada Drishti: 3rd/10th for non-Saturn)
 * 3. Mutual 7th Aspects (Samasaptaka Yoga / परस्पर सप्तम दृष्टि).
 * 4. Specific bilingual (English & Hindi) Impact analysis for each Planet × House
 *    pair, factoring planet nature, aspect percentage, and natal dignity.
 */

const PLANET_META = {
  Sun:     { en: "Sun",     hi: "सूर्य",     symbol: "☉", color: "#FBBF24", nature: "mild-malefic", natureEn: "Royal Authority & Vitality (Krura)", natureHi: "राजसी तेज, आत्मबल व अनुशासन (क्रूर)" },
  Moon:    { en: "Moon",    hi: "चंद्र",    symbol: "☽", color: "#E2E8F0", nature: "benefic",      natureEn: "Nurturing Mind & Flow (Saumya)",     natureHi: "सौम्य, मन, पोषण व भावनात्मक शांति (शुभ)" },
  Mars:    { en: "Mars",    hi: "मंगल",    symbol: "♂", color: "#F87171", nature: "malefic",      natureEn: "Fiery Drive & Courage (Agni)",       natureHi: "प्रचंड ऊर्जा, पराक्रम व तीक्ष्णता (उग्र)" },
  Mercury: { en: "Mercury", hi: "बुध",      symbol: "☿", color: "#34D399", nature: "benefic",      natureEn: "Intellect, Wit & Commerce (Saumya)", natureHi: "बुद्धि, वाणी, व्यापार व विवेक (शुभ)" },
  Jupiter: { en: "Jupiter", hi: "बृहस्पति", symbol: "♃", color: "#F59E0B", nature: "supreme-benefic", natureEn: "Divine Grace & Wisdom (Amrit)",   natureHi: "अमृत दृष्टि, ज्ञान, धर्म व विस्तार (परम शुभ)" },
  Venus:   { en: "Venus",   hi: "शुक्र",    symbol: "♀", color: "#F472B6", nature: "benefic",      natureEn: "Love, Luxury & Harmony (Saumya)",    natureHi: "सौंदर्य, प्रेम, वैभव व कला (शुभ)" },
  Saturn:  { en: "Saturn",  hi: "शनि",      symbol: "♄", color: "#A78BFA", nature: "malefic",      natureEn: "Karma, Delay & Endurance (Karmic)",  natureHi: "कर्म-परीक्षा, विलंब, धैर्य व स्थायित्व (न्याय)" },
  Rahu:    { en: "Rahu",    hi: "राहु",     symbol: "☊", color: "#94A3B8", nature: "shadow-malefic", natureEn: "Amplification & Illusion (Chhaya)", natureHi: "अति-विस्तार, महत्वाकांक्षा व आधुनिकता (छाया)" },
  Ketu:    { en: "Ketu",    hi: "केतु",     symbol: "☋", color: "#FB923C", nature: "shadow-detaching", natureEn: "Detachment & Intuition (Moksha)", natureHi: "वैराग्य, सूक्ष्म शोध व अंतर्दृष्टि (मोक्ष)" }
};

const HOUSE_META = {
  1:  { en: "Lagna (Self & Health)",            hi: "लग्न / प्रथम भाव (व्यक्तित्व व स्वास्थ्य)" },
  2:  { en: "Dhana (Wealth & Speech)",          hi: "द्वितीय भाव (धन, कुटुंब व वाणी)" },
  3:  { en: "Sahaja (Courage & Siblings)",      hi: "तृतीय भाव (पराक्रम, प्रयास व भाई-बहन)" },
  4:  { en: "Sukha (Home, Mother & Peace)",     hi: "चतुर्थ भाव (माता, गृह, वाहन व सुख)" },
  5:  { en: "Putra (Intellect & Children)",     hi: "पंचम भाव (बुद्धि, संतान, प्रेम व शिक्षा)" },
  6:  { en: "Ari (Work, Health & Obstacles)",   hi: "षष्ठ भाव (रोग, शत्रु, ऋण व प्रतिस्पर्धा)" },
  7:  { en: "Kalatra (Marriage & Partners)",    hi: "सप्तम भाव (विवाह, जीवनसाथी व साझेदारी)" },
  8:  { en: "Ayur (Transformation & Occult)",   hi: "अष्टम भाव (आयु, आकस्मिक घटना व गूढ़ ज्ञान)" },
  9:  { en: "Bhagya (Fortune, Guru & Dharma)",  hi: "नवम भाव (भाग्य, धर्म, पिता व उच्च ज्ञान)" },
  10: { en: "Karma (Career & Public Status)",   hi: "दशम भाव (करियर, पद-प्रतिष्ठा व कर्म)" },
  11: { en: "Labha (Income, Gains & Wishes)",   hi: "एकादश भाव (आय, लाभ, मित्र व इच्छा-पूर्ति)" },
  12: { en: "Vyaya (Expenses, Foreign & Moksha)", hi: "द्वादश भाव (व्यय, विदेश, शयन व मोक्ष)" }
};

/**
 * Specific Planet × Target House Drishti Impact Matrix (Authentic Parashari Effects)
 */
const PLANET_HOUSE_IMPACT = {
  Sun: {
    1:  { en: "Boosts self-confidence, commanding aura, leadership drive, and radiant vitality, though pride should be tempered.", hi: "व्यक्तित्व में तेज, आत्मविश्वास, नेतृत्व क्षमता और स्वाभिमान बढ़ाता है; अहंकार पर संयम रखें।" },
    2:  { en: "Imparts authoritative speech and steady financial dignity, though blunt words can spark family tension.", hi: "वाणी में प्रभाव व अधिकार लाता है और धन-प्रतिष्ठा देता है; परिवार में कठोर बोलने से बचें।" },
    3:  { en: "Grants fearless initiative, sharp administrative communication, and bold entrepreneurial drive.", hi: "साहस, पराक्रम व प्रशासनिक संवाद कौशल में वृद्धि करता है; स्वतंत्र प्रयासों में सफलता।" },
    4:  { en: "Supports property status and leadership from home, yet can heat up domestic peace if ego rules.", hi: "भवन-वाहन व सामाजिक सम्मान दिलाता है, परंतु घर के माहौल में क्रोध या अधिकार जताने से बचें।" },
    5:  { en: "Sharpens strategic intelligence, academic distinction, and pride in children's achievements.", hi: "बौद्धिक प्रखरता, उच्च शिक्षा में सम्मान और संतान के प्रति गौरव व अनुशासन प्रदान करता है।" },
    6:  { en: "Highly favorable for defeating rivals, clearing competitive exams, and winning legal or institutional battles.", hi: "शत्रुओं पर विजय, प्रतियोगी परीक्षाओं में सफलता और सरकारी/कानूनी मामलों में जीत दिलाता है।" },
    7:  { en: "Attracts a proud, capable spouse, though mutual ego clashes require conscious humility in marriage.", hi: "प्रभावशाली व स्वाभिमानी जीवनसाथी का संकेत; दांपत्य में परस्पर अहंकार के टकराव से बचना आवश्यक है।" },
    8:  { en: "Awakens interest in research, taxes, or longevity, while advising care against sudden Pitta/heat issues.", hi: "गूढ़ शोध, पैतृक संपत्ति व प्रशासनिक रहस्यों में रुचि; पित्त/रक्तचाप व अचानक तनाव से सावधानी रखें।" },
    9:  { en: "Blesses higher education, paternal honor, philosophical clarity, and governmental support.", hi: "भाग्य में तेज, पिता से सम्मान, धर्मनिष्ठ चिंतन व उच्च अधिकारियों से सहयोग प्राप्त होता है।" },
    10: { en: "Supremely auspicious for career fame, executive authority, government favor, and public recognition.", hi: "करियर में शीर्ष पद, राजसत्ता से लाभ, कॉर्पोरेट नेतृत्व व समाज में यश-कीर्ति प्रदान करता है।" },
    11: { en: "Expands influential networks, steady income from authority, and fulfillment of grand ambitions.", hi: "उच्च पदस्थ मित्रों से लाभ, निरंतर आय वृद्धि व बड़ी महत्वाकांक्षाओं की पूर्ति करता है।" },
    12: { en: "Encourages noble donations, foreign administrative connections, and spiritual self-reflection; watch eye strain.", hi: "विदेश से जुड़ाव, धर्मार्थ व्यय व आत्मिक जागरण देता है; नेत्र स्वास्थ्य व अनिद्रा का ध्यान रखें।" }
  },
  Moon: {
    1:  { en: "Softens demeanor with charm, emotional sensitivity, strong intuition, and public appeal.", hi: "स्वभाव में सौम्यता, आकर्षण, गहरी संवेदनशीलता, अंतर्ज्ञान और जनप्रियता लाता है।" },
    2:  { en: "Sweetens speech, fosters warm family ties, and promotes liquid financial flow and comfort.", hi: "वाणी को मधुर बनाता है, पारिवारिक स्नेह बढ़ाता है और धन-प्रवाह को सुखद बनाए रखता है।" },
    3:  { en: "Stimulates imaginative writing, gentle diplomacy, short joyful travels, and supportive sibling rapport.", hi: "रचनात्मक लेखन, कलात्मक संचार, सुखद यात्राएं व भाई-बहनों से भावनात्मक जुड़ाव बढ़ाता है।" },
    4:  { en: "Strongly blesses maternal warmth, tranquil domestic life, real estate comfort, and emotional contentment.", hi: "माता का भरपूर स्नेह, गृह-शांति, सुखद आवास, वाहन सुख व मानसिक प्रसन्नता प्रदान करता है।" },
    5:  { en: "Enhances creative imagination, tender romance, intuitive wisdom, and deep affection for children.", hi: "सृजनात्मक कल्पना, मधुर प्रेम संबंध, संतान सुख व कला-साहित्य में गहरी रुचि जगाता है।" },
    6:  { en: "Promotes healing empathy and service professions, though stress affects digestion and sleep if unmanaged.", hi: "सेवा व चिकित्सा क्षेत्र में करुणा देता है; अत्यधिक मानसिक तनाव से पाचन व नींद का ध्यान रखें।" },
    7:  { en: "Indicates an affectionate, caring, attractive partner and emotionally responsive public partnerships.", hi: "सुंदर, भावुक व देखभाल करने वाला जीवनसाथी और साझेदारी में स्नेहपूर्ण तालमेल दर्शाता है।" },
    8:  { en: "Deepens psychic perception and interest in healing/psychology; guard against mood fluctuations.", hi: "अंतर्ज्ञान, मनोविज्ञान व गूढ़ विषयों की समझ बढ़ाता है; अनावश्यक भावनात्मक उतार-चढ़ाव से बचें।" },
    9:  { en: "Nurtures devotion, pilgrimages, blessings from mother/gurus, and peaceful moral intuition.", hi: "ईश्वरीय भक्ति, तीर्थयात्रा, माता-गुरु का आशीर्वाद व धर्म में शांत श्रद्धा प्रदान करता है।" },
    10: { en: "Brings public popularity, success in hospitality/healthcare/media, and fluid career adaptability.", hi: "कार्यक्षेत्र में जनसमर्थन, आतिथ्य/चिकित्सा/मीडिया में सफलता व सहज कार्य-कौशल देता है।" },
    11: { en: "Attracts loyal female friends, fluctuating yet generous gains, and emotional fulfillment of wishes.", hi: "सहयोगी मित्र-मंडली, आय के विविध स्रोत व मन की कामनाओं की पूर्णता दिलाता है।" },
    12: { en: "Awakens meditative peace, peaceful sleep, charitable empathy, and pleasant foreign travels.", hi: "ध्यान-साधना में शांति, विदेश यात्रा, दान-पुण्य की भावना व सुखद विश्राम प्रदान करता है।" }
  },
  Mars: {
    1:  { en: "Injects bold courage, athletic stamina, and decisive action; avoid hasty anger or head-injury carelessness.", hi: "व्यक्तित्व में अदम्य साहस, शारीरिक स्फूर्ति व त्वरित निर्णय शक्ति देता है; क्रोध व जल्दबाजी से बचें।" },
    2:  { en: "Fierce asset accumulation drive and blunt candor; speak gently to preserve domestic peace.", hi: "धन अर्जन का प्रबल पराक्रम देता है, परंतु तीखी वाणी से परिवार में विवाद न होने दें।" },
    3:  { en: "Supercharges determination, competitive willpower, physical vitality, and victory over tough challenges.", hi: "पराक्रम, आत्मबल, खेल/तकनीकी कौशल व हर प्रतिस्पर्धा में अजेय विजय दिलाता है।" },
    4:  { en: "Favors land, property, and engineering assets, yet requires calming patience to prevent home friction.", hi: "भूमि, अचल संपत्ति व वाहन निर्माण में सहायक, परंतु घर के भीतर उत्तेजना व कलह से बचना आवश्यक है।" },
    5:  { en: "Sharpens technical/tactical intellect and competitive edge; avoid impulsive speculation or harshness with youth.", hi: "तकनीकी व तार्किक मेधा तेज करता है; शेयर सट्टेबाजी व संतान/प्रेम में आवेश से बचें।" },
    6:  { en: "Unbeatable aspect for crushing debts, overcoming rivals, excelling in surgery, defense, or law.", hi: "शत्रु, रोग व कर्ज पर विजय दिलाने वाली अचूक दृष्टि; रक्षा, चिकित्सा व प्रतियोगिताओं में शीर्ष सफलता।" },
    7:  { en: "Creates passionate attraction and assertive partnerships (Mangal aspect); patience avoids marital power struggles.", hi: "दांपत्य में प्रबल आकर्षण व सक्रियता देता है; मांगलिक प्रभाव शांत रखने हेतु धैर्य व मधुर संवाद अपनाएं।" },
    8:  { en: "Grants courage in crises, research acumen, and inheritance gains; drive safely and avoid sudden risks.", hi: "संकट में निर्भीकता, शल्य/गूढ़ शोध व पैतृक लाभ; वाहन चालन व जोखिम में सावधानी आवश्यक है।" },
    9:  { en: "Drives bold dharmic action and long journeys, though ideological stubbornness with elders should soften.", hi: "साहसिक यात्राओं व धर्म-कर्म में सक्रियता; पिता या गुरु से वैचारिक टकराव से बचें।" },
    10: { en: "Powerhouse for executive leadership, engineering, real estate, defense, and relentless career conquest.", hi: "करियर में प्रचंड ऊर्जा, रियल एस्टेट, इंजीनियरिंग, प्रशासन व उच्च नेतृत्व में बड़ी सफलता।" },
    11: { en: "Accelerates bold income breakthroughs, property gains, and fierce drive to conquer big goals.", hi: "बड़े आर्थिक लाभ, भूमि/तकनीक से आय व महत्वाकांक्षाओं की तीव्र पूर्ति कराता है।" },
    12: { en: "Directs energy toward foreign projects or hidden expenses; yoga grounds restless sleep and anger.", hi: "विदेश कार्य व गुप्त खर्चों को सक्रिय करता है; क्रोध व अनिद्रा संतुलित करने हेतु व्यायाम/योग करें।" }
  },
  Mercury: {
    1:  { en: "Bestows articulate wit, youthful charm, keen logic, and quick business-minded adaptability.", hi: "व्यक्तित्व में वाक्पटुता, युवा आकर्षण, कुशाग्र तर्कशक्ति व हर परिस्थिति में ढलने की कला देता है।" },
    2:  { en: "Greatly enhances persuasive speech, financial accounting, singing/writing, and wise family counsel.", hi: "मीठी व तार्किक वाणी, धन प्रबंधन, लेखन/बैंकिंग व कुटुंब में बुद्धिमानीपूर्ण निर्णय देता है।" },
    3:  { en: "Excels in media, communications, digital skills, publishing, and lively bonds with siblings.", hi: "संचार, मीडिया, लेखन, डिजिटल कौशल व छोटे भाई-बहनों से बौद्धिक तालमेल को उत्कृष्ट बनाता है।" },
    4:  { en: "Brings intellectual home atmosphere, learning at home, smart property choices, and cheerful clarity.", hi: "घर में शिक्षा व संवाद का सुंदर माहौल, समझदारीपूर्ण संपत्ति निर्णय व मानसिक प्रसन्नता देता है।" },
    5:  { en: "Outstanding for analytical mastery, mathematics, coding, investments, and clever, eloquent children.", hi: "गणित, कोडिंग, विश्लेषण, निवेश व मेधावी संतान के लिए अत्यंत शुभ व प्रखर बौद्धिक दृष्टि।" },
    6:  { en: "Sharpens problem-solving, legal argumentation, auditing, and smart handling of workplace hurdles.", hi: "समस्या-समाधान, वकालत, ऑडिटिंग व कार्यक्षेत्र की चुनौतियों को बुद्धि से हल करने की क्षमता देता है।" },
    7:  { en: "Attracts a witty, educated, communicative spouse and fosters smart commercial partnerships.", hi: "सुशिक्षित, चतुर व संवादकुशल जीवनसाथी तथा सफल व्यापारिक साझेदारी का निर्माण करता है।" },
    8:  { en: "Fuels investigative research, astrology, data forensics, insurance, and sharp crisis analysis.", hi: "गूढ़ अनुसंधान, डेटा एनालिटिक्स, ज्योतिष, बीमा व जटिल रहस्यों के विश्लेषण में प्रवीण बनाता है।" },
    9:  { en: "Supports higher academic degrees, multilingual skills, publishing, and rational philosophical inquiry.", hi: "उच्च शिक्षा, बहुभाषी कौशल, प्रकाशन व तार्किक धर्म-दर्शन की समझ को गहरा करता है।" },
    10: { en: "Boosts careers in commerce, IT, consultancy, marketing, banking, and eloquent leadership.", hi: "व्यापार, आईटी, परामर्श, बैंकिंग, मार्केटिंग व वाणी-आधारित करियर में शानदार प्रगति दिलाता है।" },
    11: { en: "Generates multi-stream commercial income, clever networking, and gains through friends and trade.", hi: "व्यापार व नेटवर्किंग से बहु-आयामी आय, बुद्धिमान मित्रों का साथ व लाभ के नए द्वार खोलता है।" },
    12: { en: "Sharpens quiet research, foreign business documentation, and imaginative writing; rest the mind at night.", hi: "एकांत शोध, विदेशी व्यापार दस्तावेज व लेखन में दक्षता; रात्रि में अति-चिंतन से बचें।" }
  },
  Jupiter: {
    1:  { en: "Supreme Amrit Drishti: Shields health, grants wisdom, ethical aura, optimism, and divine protection.", hi: "परम शुभ अमृत दृष्टि: स्वास्थ्य की रक्षा, विवेक, नैतिक तेज, आशावाद व ईश्वरीय संरक्षण प्रदान करती है।" },
    2:  { en: "Blesses truthful, respected speech, steady wealth growth, family harmony, and noble lineage values.", hi: "सत्यनिष्ठ व आदरणीय वाणी, स्थायी धन संचय, पारिवारिक सुख व कुल-मर्यादा में वृद्धि करती है।" },
    3:  { en: "Uplifts courage with righteousness, blesses siblings, and inspires wise communication and teaching.", hi: "साहस को धर्म की दिशा देती है, भाई-बहनों का कल्याण व ज्ञानवर्धक लेखन-संचार प्रदान करती है।" },
    4:  { en: "Fills home with peace, blessings from mother, spacious property, and deep inner spiritual contentment.", hi: "गृह-सुख, माता का आशीर्वाद, उत्तम मकान-वाहन व हृदय में गहरी आत्मिक शांति लाती है।" },
    5:  { en: "Highly auspicious for children, scholarship, pure wisdom, Purva Punya, and blessed romance.", hi: "संतान सुख, उच्च विद्या, पूर्व-पुण्य फल, सात्विक प्रेम व विवेकपूर्ण निर्णयों का वरदान देती है।" },
    6:  { en: "Softens rivalries into compromises, protects immunity, and resolves debts through ethical effort.", hi: "शत्रुओं व विवादों को शांत करती है, रोगों से रक्षा करती है व कर्ज मुक्ति का मार्ग खोलती है।" },
    7:  { en: "Golden marital blessing: Bestows a wise, loyal, respectable spouse and protects marriage longevity.", hi: "विवाह के लिए सर्वोत्तम अमृत दृष्टि: सुसंस्कृत, निष्ठावान जीवनसाथी व अखंड दांपत्य सुख सुनिश्चित करती है।" },
    8:  { en: "Acts as a protective shield (Ayur Karaka), grants peaceful longevity, spiritual depth, and easy inheritances.", hi: "आयु व संकटों से रक्षा कवच बनाती है, गूढ़ आध्यात्मिक ज्ञान व सहज पैतृक लाभ दिलाती है।" },
    9:  { en: "Magnifies Bhagya (fortune), guru's grace, higher dharma, pilgrimage, and ancestral blessings.", hi: "भाग्योदय, गुरुकृपा, धर्मनिष्ठा, तीर्थयात्रा व पिता/पूर्वजों का भरपूर आशीर्वाद प्रदान करती है।" },
    10: { en: "Elevates career reputation, brings ethical authority, advisory roles, and honored public standing.", hi: "कार्यक्षेत्र में उच्च सम्मान, नैतिक नेतृत्व, परामर्श/न्याय/शिक्षा में प्रतिष्ठा दिलाती है।" },
    11: { en: "Abundant blessing for honorable wealth, elder support, righteous networks, and wish fulfillment.", hi: "वैध स्रोतों से विपुल धन लाभ, श्रेष्ठ मित्रों का सहयोग व शुभ कामनाओं की सहज सिद्धि देती है।" },
    12: { en: "Bestows spiritual liberation (Moksha tendencies), noble charity, peaceful sleep, and foreign wisdom.", hi: "मोक्ष व ध्यान की ओर झुकाव, परमार्थ दान, शांत निद्रा व विदेश में सम्मानजनक अनुभव देती है।" }
  },
  Venus: {
    1:  { en: "Graces personality with natural charm, artistic flair, polished manners, and magnetic warmth.", hi: "व्यक्तित्व में सौंदर्य, आकर्षण, कलात्मक रुचि, मधुर व्यवहार व जीवन के प्रति सुरुचि लाता है।" },
    2:  { en: "Enhances melodious speech, luxurious dining, fine jewelry/savings, and affectionate family bonds.", hi: "मधुर वाणी, स्वादिष्ट भोजन, आभूषण व धन संचय तथा परिवार में प्रेमपूर्ण सामंजस्य बढ़ाता है।" },
    3:  { en: "Inspires fine arts, music, design skills, graceful expression, and pleasant journeys.", hi: "संगीत, कला, डिजाइन, मधुर अभिव्यक्ति व सुखद लघु यात्राओं में विशेष रुचि व सफलता देता है।" },
    4:  { en: "Luxurious blessing for aesthetic homes, premium vehicles, domestic joy, and comfort.", hi: "सुंदर सुसज्जित घर, उत्तम वाहन सुख, भौतिक ऐश्वर्य व पारिवारिक प्रसन्नता का कारक है।" },
    5:  { en: "Awakens romantic grace, artistic genius, joyful creativity, and affectionate bonds with children.", hi: "प्रेम में सौंदर्य, कलात्मक प्रतिभा, रचनात्मक आनंद व संतान के साथ स्नेहपूर्ण संबंध देता है।" },
    6:  { en: "Promotes diplomatic conflict resolution; avoid overindulgence in sweets/luxury affecting sugar balance.", hi: "विवादों को कूटनीति से सुलझाता है; अधिक मीठे व विलासिता से स्वास्थ्य व खर्च पर संयम रखें।" },
    7:  { en: "Attracts a charming, loving, refined life partner and sweetens marital harmony and partnership wealth.", hi: "आकर्षक, स्नेही व कलाप्रेमी जीवनसाथी दिलाता है तथा दांपत्य व साझेदारी में सुख बढ़ाता है।" },
    8:  { en: "Supports joint marital wealth, partner's resources, and serene intimacy; keep relationships transparent.", hi: "विवाह उपरांत संयुक्त धन व सुख बढ़ाता है; प्रेम व वित्तीय मामलों में पारदर्शिता बनाए रखें।" },
    9:  { en: "Cultivates devotion through art/music, blessed travels, cultural refinement, and joyous fortune.", hi: "भक्ति, कला-संस्कृति, सुखद लंबी यात्राएं व भाग्य में सौंदर्य व समृद्धि का समावेश करता है।" },
    10: { en: "Supports thriving careers in design, luxury, hospitality, media, diplomacy, and tasteful branding.", hi: "फैशन, मीडिया, कला, आतिथ्य, आर्किटेक्चर व ब्रांडिंग जैसे क्षेत्रों में चमत्कारी उन्नति देता है।" },
    11: { en: "Attracts abundant material comforts, supportive social circles, and joyful realization of desires.", hi: "विपुल सुख-सुविधाएं, स्नेही सामाजिक मित्र व जीवन की कामनाओं की मधुर पूर्ति कराता है।" },
    12: { en: "Deepens marital bedroom bliss, aesthetic retreats, international luxury, and charitable kindness.", hi: "दांपत्य शयन सुख, अंतरराष्ट्रीय यात्रा, विलासिता व सुरुचिपूर्ण व्यय एवं दानशीलता बढ़ाता है।" }
  },
  Saturn: {
    1:  { en: "Builds stoic discipline, serious maturity, and slow enduring resilience; avoid pessimism or stiffness.", hi: "व्यक्तित्व में गंभीरता, अनुशासन व असीम धैर्य देता है; निराशावाद व आलस्य से बचना आवश्यक है।" },
    2:  { en: "Enforces cautious savings and truthful, measured speech; wealth compounds steadily after age 30.", hi: "धन संचय में मितव्ययिता व नपी-तुली वाणी देता है; ३० की उम्र के बाद स्थायी पूंजी निर्माण कराता है।" },
    3:  { en: "Special 3rd Aspect: Grants iron perseverance and steady stamina, though tasks demand patient repetition.", hi: "विशेष तृतीय दृष्टि: अटल परिश्रम व धैर्य देती है; प्रयासों में निरंतरता रखने पर स्थायी विजय मिलती है।" },
    4:  { en: "Tests domestic comfort early on to build discipline; later anchors solid real estate and sober peace.", hi: "प्रारंभिक गृह सुख में परीक्षा लेता है, परंतु धैर्य व सेवा से स्थायी अचल संपत्ति व परिपक्व शांति देता है।" },
    5:  { en: "Deepens structured, analytical study and serious responsibility toward children; shun speculative gambles.", hi: "गंभीर, अनुशासित विद्या व संतान के प्रति दायित्वबोध देता है; सट्टे व जोखिम से दूर रहें।" },
    6:  { en: "Strong karma-yoga aspect: Outlasts rivals, builds immunity to hard work, and succeeds in law/service.", hi: "संघर्ष व प्रतिस्पर्धा में धैर्य से विजय दिलाता है; कानून, सेवा व कठिन कार्यों में अजेय क्षमता देता है।" },
    7:  { en: "Delays marriage slightly for maturity, then anchors a deeply loyal, faithful, enduring partnership.", hi: "विवाह में परिपक्वता हेतु कुछ विलंब ला सकता है, परंतु एक बार होने पर अत्यंत स्थायी व निष्ठावान साथ देता है।" },
    8:  { en: "Enhances longevity (Ayur), profound research stamina, and karmic endurance through life transitions.", hi: "दीर्घायु, गहन शोध की क्षमता व कठिन जीवन परिवर्तनों से तपकर निखरने का सामर्थ्य प्रदान करता है।" },
    9:  { en: "Turns philosophy into practical duty; luck unfolds steadily through hard work, humility, and justice.", hi: "भाग्य को परिश्रम व न्याय से जोड़ता है; दिखावे के बजाय वास्तविक कर्म-धर्म से भाग्योदय कराता है।" },
    10: { en: "Special 10th Aspect: Builds monumental, lasting career empires through patient, disciplined labor.", hi: "विशेष दशम दृष्टि: कठोर परिश्रम व अनुशासन से करियर में विशाल, स्थायी साम्राज्य व उच्च पद दिलाती है।" },
    11: { en: "Guarantees durable, long-term wealth accumulation and loyal, mature alliances later in life.", hi: "दीर्घकालिक स्थायी आय, परिपक्व मित्र व जीवन के उत्तरार्ध में अटल समृद्धि सुनिश्चित करता है।" },
    12: { en: "Curtails wasteful impulses, teaches spiritual detachment, and supports disciplined foreign work.", hi: "फिजूलखर्ची पर अंकुश लगाता है, वैराग्य व ध्यान की ओर मोड़ता है और विदेश में कर्म-क्षेत्र बनाता है।" }
  },
  Rahu: {
    1:  { en: "Amplifies charisma, unconventional individuality, and ambition; stay grounded against sudden confusion.", hi: "व्यक्तित्व में अनूठा आकर्षण, आधुनिक सोच व बड़ी महत्वाकांक्षा जगाता है; भ्रम से बचकर यथार्थ में रहें।" },
    2:  { en: "Sparks bold wealth desires and persuasive, sharp speech; keep financial dealings strictly transparent.", hi: "बड़े धन की तीव्र इच्छा व प्रभावशाली वाणी देता है; आर्थिक लेन-देन में पूर्ण पारदर्शिता रखें।" },
    3:  { en: "Drives fearless innovation, digital/media boldness, and willingness to break traditional limits.", hi: "नवाचार, मीडिया/टेक्नोलॉजी में निर्भीक प्रयास व पारंपरिक सीमाओं को तोड़ने का साहस देता है।" },
    4:  { en: "Creates desire for grand homes/foreign relocation; keep domestic spaces peaceful and decluttered.", hi: "विशाल घर, आधुनिक सुख या विदेश निवास की चाह बढ़ाता है; घर में शांति व स्वच्छता बनाए रखें।" },
    5:  { en: "Ignites out-of-the-box intellect and tech inventiveness; avoid speculative mania or romantic illusions.", hi: "लीक से हटकर रचनात्मक व तकनीकी बुद्धि देता है; सट्टेबाजी व प्रेम में भ्रम से सावधान रहें।" },
    6:  { en: "Exceptionally potent against enemies and competitive hurdles through sharp, unconventional strategy.", hi: "शत्रुओं, बाधाओं व प्रतिस्पर्धा को चतुर और आधुनिक रणनीति से परास्त करने की अद्भुत शक्ति देता है।" },
    7:  { en: "Attracts unconventional, dynamic, or cross-cultural partnerships; clarity prevents illusions.", hi: "आधुनिक, अंतर-सांस्कृतिक या प्रभावशाली साझेदारी/विवाह का संकेत; संबंधों में स्पष्ट संवाद रखें।" },
    8:  { en: "Deepens fascination with hidden sciences, biotech, and deep tech; avoid risky shortcuts.", hi: "गूढ़ विज्ञान, रिसर्च, डेटा व रहस्यमयी विद्याओं में दक्षता; किसी भी संदिग्ध शॉर्टकट से बचें।" },
    9:  { en: "Questions blind dogma to pursue global wisdom, foreign education, and modern philosophical reform.", hi: "अंधविश्वास से परे वैश्विक ज्ञान, विदेशी शिक्षा व आधुनिक दार्शनिक दृष्टिकोण प्रदान करता है।" },
    10: { en: "Fuels sky-high career ambition, tech/global MNC breakthroughs, and magnetic public visibility.", hi: "करियर में असाधारण महत्वाकांक्षा, ग्लोबल टेक/एमएनसी व पब्लिक इमेज में अचानक बड़ी उछाल देता है।" },
    11: { en: "Multiplicative aspect for sudden income leaps, global networks, and ambitious wealth expansion.", hi: "अप्रत्याशित धन लाभ, बड़े नेटवर्क व आधुनिक स्रोतों से आय में तीव्र विस्तार कराता है।" },
    12: { en: "Strongly activates foreign travel, MNC careers, and global horizons; guard against sleep restlessness.", hi: "विदेश यात्रा, अंतरराष्ट्रीय करियर व विदेशी भूमि से लाभ सक्रिय करता है; अनिद्रा से बचाव करें।" }
  },
  Ketu: {
    1:  { en: "Imparts spiritual introspection, minimalist independence, and quiet intuitive depth.", hi: "व्यक्तित्व में आध्यात्मिक गहराई, अंतर्मुखी स्वतंत्रता व सूक्ष्म अंतर्दृष्टि प्रदान करता है।" },
    2:  { en: "Detaches from petty greed and lends razor-sharp, perceptive speech; stay warm with family.", hi: "धन के अंधे मोह से दूर रखकर सटीक व गहन वाणी देता है; परिवार से आत्मीय संवाद बनाए रखें।" },
    3:  { en: "Turns effort inward into research, coding, spiritual courage, and quiet persistence.", hi: "प्रयासों को शोध, तकनीक व आध्यात्मिक साहस की ओर मोड़ता है; धैर्यपूर्ण एकाग्रता देता है।" },
    4:  { en: "Seeks inner peace over showy luxury; keep a sacred meditation corner at home.", hi: "बाहरी दिखावे से अधिक आंतरिक शांति की खोज कराता है; घर में एक शांत पूजा/ध्यान स्थान रखें।" },
    5:  { en: "Sharpens deep analytical/mathematical genius and intuitive spiritual wisdom (Siddhi potential).", hi: "गहन गणितीय, तार्किक व मंत्र-साधना की प्रज्ञा को तीव्र करता है; शोध में श्रेष्ठ परिणाम देता है।" },
    6:  { en: "Dissolves petty enmities quietly and favors holistic healing, diagnostics, and selfless service.", hi: "विरोधियों को शांत करता है तथा समग्र चिकित्सा, निदान व निष्काम सेवा में सफलता देता है।" },
    7:  { en: "Seeks soulful depth over superficial romance; conscious warmth prevents emotional distance in marriage.", hi: "रिश्तों में सतही दिखावे के बजाय आत्मिक गहराई चाहता है; दांपत्य में संवाद व स्नेह बनाए रखें।" },
    8:  { en: "Profoundly enhances occult wisdom, meditation, psychology, and fearless transformation.", hi: "ध्यान, योग, ज्योतिष, मनोविज्ञान व जीवन के गूढ़ रहस्यों में अद्वितीय सिद्धि प्रदान करता है।" },
    9:  { en: "Awakens sincere spiritual pilgrimage, past-life dharma wisdom, and pursuit of higher truth.", hi: "सच्चे अध्यात्म, तीर्थयात्रा, पूर्वजन्म के धर्म-संस्कार व परम सत्य की खोज को जागृत करता है।" },
    10: { en: "Guides career toward specialized mastery, research, healing, or behind-the-scenes excellence.", hi: "करियर में किसी विशिष्ट विद्या, रिसर्च, हीलिंग या परदे के पीछे से उच्च गुणवत्ता वाले कार्य में सफलता।" },
    11: { en: "Attracts selective, wise networks and subtle, unexpected fulfillment once ego attachment drops.", hi: "चुनिंदा व ज्ञानी मित्र देता है; जब मोह से ऊपर उठकर कर्म करते हैं तो अनायास लाभ प्राप्त होता है।" },
    12: { en: "Supreme Moksha Drishti: Deepens meditation, liberation-seeking wisdom, and tranquil solitude.", hi: "सर्वोच्च मोक्ष दृष्टि: ध्यान, वैराग्य, आत्म-साक्षात्कार व शांत आध्यात्मिक उन्नति का मार्ग खोलती है।" }
  }
};

/**
 * Computes BPHS Drishti rule for a planet across target distances (3, 4, 5, 7, 8, 9, 10)
 */
function getPlanetAspectOffsets(planetName) {
  const aspects = [];

  // Universal 7th (100% Full)
  aspects.push({ dist: 7, pct: 100, virupas: 60, padas: 4, isSpecial: false, typeEn: "Full (7th Purna)", typeHi: "पूर्ण ७वीं दृष्टि (१००%)" });

  // Mars Special 4th & 8th (100%), else 75% (Tripada)
  if (planetName === "Mars") {
    aspects.push({ dist: 4, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (4th)", typeHi: "विशेष पूर्ण ४थी दृष्टि (१००%)" });
    aspects.push({ dist: 8, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (8th)", typeHi: "विशेष पूर्ण ८वीं दृष्टि (१००%)" });
  } else {
    aspects.push({ dist: 4, pct: 75, virupas: 45, padas: 3, isSpecial: false, typeEn: "Three-Quarter (4th)", typeHi: "त्रिपाद ४थी दृष्टि (७५%)" });
    aspects.push({ dist: 8, pct: 75, virupas: 45, padas: 3, isSpecial: false, typeEn: "Three-Quarter (8th)", typeHi: "त्रिपाद ८वीं दृष्टि (७५%)" });
  }

  // Jupiter / Rahu / Ketu Special 5th & 9th (100%), else 50% (Ardha)
  if (planetName === "Jupiter" || planetName === "Rahu" || planetName === "Ketu") {
    aspects.push({ dist: 5, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (5th)", typeHi: "विशेष पूर्ण ५वीं दृष्टि (१००%)" });
    aspects.push({ dist: 9, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (9th)", typeHi: "विशेष पूर्ण ९वीं दृष्टि (१००%)" });
  } else {
    aspects.push({ dist: 5, pct: 50, virupas: 30, padas: 2, isSpecial: false, typeEn: "Half (5th)", typeHi: "अर्ध ५वीं दृष्टि (५०%)" });
    aspects.push({ dist: 9, pct: 50, virupas: 30, padas: 2, isSpecial: false, typeEn: "Half (9th)", typeHi: "अर्ध ९वीं दृष्टि (५०%)" });
  }

  // Saturn Special 3rd & 10th (100%), else 25% (Pada)
  if (planetName === "Saturn") {
    aspects.push({ dist: 3, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (3rd)", typeHi: "विशेष पूर्ण ३री दृष्टि (१००%)" });
    aspects.push({ dist: 10, pct: 100, virupas: 60, padas: 4, isSpecial: true, typeEn: "Special Full (10th)", typeHi: "विशेष पूर्ण १०वीं दृष्टि (१००%)" });
  } else {
    aspects.push({ dist: 3, pct: 25, virupas: 15, padas: 1, isSpecial: false, typeEn: "Quarter (3rd)", typeHi: "पाद ३री दृष्टि (२५%)" });
    aspects.push({ dist: 10, pct: 25, virupas: 15, padas: 1, isSpecial: false, typeEn: "Quarter (10th)", typeHi: "पाद १०वीं दृष्टि (२५%)" });
  }

  // Sort by strength descending (100% first), then by house distance ascending
  aspects.sort((a, b) => b.pct - a.pct || a.dist - b.dist);
  return aspects;
}

function getPolarityMeta(planetName, planetStatus = "", lang = "en") {
  const isHi = lang === "hi";
  const st = (planetStatus || "").toLowerCase();
  const isStrong = st.includes("exalted") || st.includes("उच्च") || st.includes("own") || st.includes("स्व") || st.includes("mool") || st.includes("मूल") || st.includes("friend") || st.includes("मित्र");
  const isWeak = st.includes("debilitated") || st.includes("नीच") || st.includes("enemy") || st.includes("शत्रु");

  if (planetName === "Jupiter" || planetName === "Venus" || planetName === "Mercury" || planetName === "Moon") {
    return {
      tone: isWeak ? "mixed" : "auspicious",
      badgeEn: isWeak ? "Gentle / Conditional Support" : "Auspicious Shubha Blessing",
      badgeHi: isWeak ? "सामान्य / संतुलित शुभ प्रभाव" : "अत्यंत शुभ व पोषक दृष्टि",
      color: isWeak ? "#FBBF24" : "#34D399"
    };
  }
  if (planetName === "Saturn") {
    return {
      tone: isStrong ? "mixed" : "challenging",
      badgeEn: isStrong ? "Disciplined Growth & Stability" : "Karmic Test & Patience Required",
      badgeHi: isStrong ? "अनुशासन व स्थायी निर्माण दृष्टि" : "कर्म-परीक्षा व धैर्य आवश्यक",
      color: isStrong ? "#60A5FA" : "#FBBF24"
    };
  }
  if (planetName === "Mars" || planetName === "Sun") {
    return {
      tone: isStrong ? "mixed" : "intense",
      badgeEn: isStrong ? "High Energy & Decisive Drive" : "Fiery / Intense (Caution Needed)",
      badgeHi: isStrong ? "प्रबल ऊर्जा व निर्णायक शक्ति" : "तीक्ष्ण अग्नि प्रभाव (संयम रखें)",
      color: isStrong ? "#FBBF24" : "#F87171"
    };
  }
  // Rahu / Ketu
  return {
    tone: "intense",
    badgeEn: planetName === "Rahu" ? "Amplifying / Unconventional Push" : "Detaching / Spiritualizing Gaze",
    badgeHi: planetName === "Rahu" ? "तीव्र विस्तार व आधुनिक आकर्षण" : "वैराग्य, शोध व सूक्ष्म दृष्टि",
    color: planetName === "Rahu" ? "#94A3B8" : "#FB923C"
  };
}

/**
 * Generates complete Graha Drishti analysis across all 9 planets and all 12 houses.
 */
export function calculateGrahaDrishtiAnalysis(planetData, houses, lang = "en") {
  const isHi = lang === "hi";
  if (!planetData) return null;

  const planetOrder = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
  const byPlanet = {};
  const byHouse = {};

  for (let h = 1; h <= 12; h++) {
    const hInfo = houses?.[h] || {};
    const hMeta = HOUSE_META[h];
    byHouse[h] = {
      house: h,
      houseTitle: isHi ? hMeta.hi : hMeta.en,
      sign: hInfo.sign || "",
      signSanskrit: hInfo.signSanskrit || "",
      occupants: hInfo.planets || [],
      incomingAspects: [],
      fullCount: 0,
      partialCount: 0,
      totalVirupas: 0,
      summaryEn: "",
      summaryHi: ""
    };
  }

  planetOrder.forEach(pName => {
    const pd = planetData[pName];
    if (!pd) return;
    const fromHouse = pd.house || 1;
    const pMeta = PLANET_META[pName];
    const polarity = getPolarityMeta(pName, pd.status, lang);
    const aspectDefs = getPlanetAspectOffsets(pName);

    const aspects = aspectDefs.map(def => {
      const targetHouse = ((fromHouse - 1 + (def.dist - 1)) % 12) + 1;
      const targetSign = houses?.[targetHouse]?.sign || "";
      const targetSignSanskrit = houses?.[targetHouse]?.signSanskrit || "";
      const impactObj = PLANET_HOUSE_IMPACT[pName]?.[targetHouse] || { en: "", hi: "" };

      const intensityPrefixEn = def.pct === 100
        ? "Full 100% gaze: "
        : def.pct === 75
        ? "Strong 75% three-quarter gaze: "
        : def.pct === 50
        ? "Moderate 50% half gaze: "
        : "Subtle 25% quarter gaze: ";

      const intensityPrefixHi = def.pct === 100
        ? "पूर्ण १००% दृष्टि प्रभाव: "
        : def.pct === 75
        ? "प्रबल ७५% (त्रिपाद) दृष्टि प्रभाव: "
        : def.pct === 50
        ? "मध्यम ५०% (अर्ध) दृष्टि प्रभाव: "
        : "सूक्ष्म २५% (पाद) दृष्टि प्रभाव: ";

      const aspectEntry = {
        fromPlanet: pName,
        fromPlanetHi: pMeta.hi,
        fromSymbol: pMeta.symbol,
        fromColor: pMeta.color,
        fromHouse,
        fromSign: pd.sign,
        fromStatus: pd.status || "",
        targetHouse,
        targetHouseTitle: isHi ? HOUSE_META[targetHouse].hi : HOUSE_META[targetHouse].en,
        targetSign,
        targetSignSanskrit,
        distance: def.dist,
        pct: def.pct,
        virupas: def.virupas,
        padas: def.padas,
        isFull: def.pct === 100,
        isSpecial: def.isSpecial,
        typeLabel: isHi ? def.typeHi : def.typeEn,
        polarityTone: polarity.tone,
        polarityBadge: isHi ? polarity.badgeHi : polarity.badgeEn,
        polarityColor: polarity.color,
        impact: isHi ? `${intensityPrefixHi}${impactObj.hi}` : `${intensityPrefixEn}${impactObj.en}`,
        rawImpact: isHi ? impactObj.hi : impactObj.en
      };

      // Register in target house
      byHouse[targetHouse].incomingAspects.push(aspectEntry);
      byHouse[targetHouse].totalVirupas += def.virupas;
      if (def.pct === 100) byHouse[targetHouse].fullCount += 1;
      else byHouse[targetHouse].partialCount += 1;

      return aspectEntry;
    });

    byPlanet[pName] = {
      planet: pName,
      planetHi: pMeta.hi,
      symbol: pMeta.symbol,
      color: pMeta.color,
      nature: isHi ? pMeta.natureHi : pMeta.natureEn,
      house: fromHouse,
      sign: pd.sign,
      signSanskrit: pd.signSanskrit,
      degree: pd.formattedDegree || pd.degree,
      status: pd.status || "",
      polarityBadge: isHi ? polarity.badgeHi : polarity.badgeEn,
      polarityColor: polarity.color,
      fullAspects: aspects.filter(a => a.pct === 100),
      partialAspects: aspects.filter(a => a.pct < 100),
      allAspects: aspects
    };
  });

  // Sort incoming aspects in every house (100% first, then highest Virupas, benefic highlight)
  for (let h = 1; h <= 12; h++) {
    const hObj = byHouse[h];
    hObj.incomingAspects.sort((a, b) => b.pct - a.pct || (b.isSpecial ? 1 : 0) - (a.isSpecial ? 1 : 0));

    const fullOnes = hObj.incomingAspects.filter(a => a.pct === 100);
    if (fullOnes.length > 0) {
      const namesEn = fullOnes.map(a => `${a.fromPlanet} (${a.pct}%)`).join(", ");
      const namesHi = fullOnes.map(a => `${a.fromPlanetHi} (${a.pct}%)`).join(", ");
      hObj.summaryEn = `Directly receiving ${fullOnes.length} full 100% Drishti from ${namesEn}, plus ${hObj.partialCount} partial aspects (Total: ${hObj.totalVirupas} Virupas).`;
      hObj.summaryHi = `इस भाव पर ${namesHi} की ${fullOnes.length} पूर्ण (१००%) दृष्टि तथा ${hObj.partialCount} आंशिक दृष्टियां पड़ रही हैं (कुल बल: ${hObj.totalVirupas} विरूपा)।`;
    } else {
      hObj.summaryEn = `No 100% full aspect; modulated by ${hObj.partialCount} partial Parashari aspects (Total: ${hObj.totalVirupas} Virupas).`;
      hObj.summaryHi = `कोई पूर्ण १००% दृष्टि नहीं है; ${hObj.partialCount} आंशिक दृष्टियों (कुल ${hObj.totalVirupas} विरूपा) से प्रभावित।`;
    }
  }

  // Detect Mutual 7th Aspects (Samasaptaka Yoga / परस्पर सप्तम दृष्टि) — skip trivial always-opposite Rahu/Ketu pair
  const mutualAspects = [];
  for (let i = 0; i < planetOrder.length; i++) {
    for (let j = i + 1; j < planetOrder.length; j++) {
      const p1 = planetOrder[i];
      const p2 = planetOrder[j];
      if ((p1 === "Rahu" && p2 === "Ketu") || (p1 === "Ketu" && p2 === "Rahu")) continue;
      const h1 = planetData[p1]?.house;
      const h2 = planetData[p2]?.house;
      if (h1 && h2 && (((h1 - 1 + 6) % 12) + 1 === h2)) {
        mutualAspects.push({
          p1,
          p2,
          p1Hi: PLANET_META[p1].hi,
          p2Hi: PLANET_META[p2].hi,
          h1,
          h2,
          descEn: `${p1} (H${h1}) and ${p2} (H${h2}) cast mutual 100% 7th Drishti (Samasaptaka) linking both houses directly.`,
          descHi: `${PLANET_META[p1].hi} (भाव ${h1}) और ${PLANET_META[p2].hi} (भाव ${h2}) एक-दूसरे पर १००% परस्पर सप्तम (समसप्तक) दृष्टि डाल रहे हैं।`
        });
      }
    }
  }

  return {
    byPlanet,
    byHouse,
    mutualAspects
  };
}
