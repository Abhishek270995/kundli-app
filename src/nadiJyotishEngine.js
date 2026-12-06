import { AstroTime, GeoVector, Ecliptic, Body } from "astronomy-engine";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * NADI JYOTISH SHASTRA (BHRIGU NANDI NADI) EXACT MARRIAGE PREDICTION ENGINE
 * ─────────────────────────────────────────────────────────────────────────────
 * Implements authentic Nadi astrology rules:
 * 1. Gender-specific Karaka mapping:
 *    - Male: Jeeva = Jupiter, Spouse (Kalatra Karaka) = Venus
 *    - Female/Other: Jeeva = Venus, Spouse (Pati Karaka) = Mars
 * 2. Marriage Promise Check: Distance in houses from Jeeva -> Spouse Karaka
 *    - Favorable: 1, 2, 3, 5, 7, 9, 11, 12
 *    - Challenging/Delayed: 4, 6, 8, 10 (checked for Jupiter trinal relief)
 * 3. BNN Trinal (1-5-9) & Progressional (2-12, 7) Planetary Network around Spouse Karaka
 * 4. Real NASA/JPL-precision Astronomical Transit Scanner (astronomy-engine):
 *    - Scans Transit Jupiter (1, 5, 7, 9 from Spouse Karaka & 7th sign)
 *    - Scans Transit Saturn (1, 3, 5, 7, 9, 10 Double-Transit karmic seal)
 *    - Refines exact wedding months via Transit Sun & Venus/Mars micro-transits
 * 5. Spouse Profession (10th sign & trines from Spouse Karaka), Direction, Traits & Remedies
 */

const NADI_SIGNS = [
  { name: "Aries", sanskrit: "Mesha", hi: "मेष", lord: "Mars", element: "Fire", dirEn: "East (Purva)", dirHi: "पूर्व दिशा (East)", modality: "Movable" },
  { name: "Taurus", sanskrit: "Vrishabha", hi: "वृषभ", lord: "Venus", element: "Earth", dirEn: "South (Dakshina)", dirHi: "दक्षिण दिशा (South)", modality: "Fixed" },
  { name: "Gemini", sanskrit: "Mithuna", hi: "मिथुन", lord: "Mercury", element: "Air", dirEn: "West (Pashchim)", dirHi: "पश्चिम दिशा (West)", modality: "Dual" },
  { name: "Cancer", sanskrit: "Karka", hi: "कर्क", lord: "Moon", element: "Water", dirEn: "North (Uttara)", dirHi: "उत्तर दिशा (North)", modality: "Movable" },
  { name: "Leo", sanskrit: "Simha", hi: "सिंह", lord: "Sun", element: "Fire", dirEn: "East (Purva)", dirHi: "पूर्व दिशा (East)", modality: "Fixed" },
  { name: "Virgo", sanskrit: "Kanya", hi: "कन्या", lord: "Mercury", element: "Earth", dirEn: "South (Dakshina)", dirHi: "दक्षिण दिशा (South)", modality: "Dual" },
  { name: "Libra", sanskrit: "Tula", hi: "तुला", lord: "Venus", element: "Air", dirEn: "West (Pashchim)", dirHi: "पश्चिम दिशा (West)", modality: "Movable" },
  { name: "Scorpio", sanskrit: "Vrishchika", hi: "वृश्चिक", lord: "Mars", element: "Water", dirEn: "North (Uttara)", dirHi: "उत्तर दिशा (North)", modality: "Fixed" },
  { name: "Sagittarius", sanskrit: "Dhanu", hi: "धनु", lord: "Jupiter", element: "Fire", dirEn: "East (Purva)", dirHi: "पूर्व दिशा (East)", modality: "Dual" },
  { name: "Capricorn", sanskrit: "Makara", hi: "मकर", lord: "Saturn", element: "Earth", dirEn: "South (Dakshina)", dirHi: "दक्षिण दिशा (South)", modality: "Movable" },
  { name: "Aquarius", sanskrit: "Kumbha", hi: "कुंभ", lord: "Saturn", element: "Air", dirEn: "West (Pashchim)", dirHi: "पश्चिम दिशा (West)", modality: "Fixed" },
  { name: "Pisces", sanskrit: "Meena", hi: "मीन", lord: "Jupiter", element: "Water", dirEn: "North (Uttara)", dirHi: "उत्तर दिशा (North)", modality: "Dual" }
];

const PLANET_HI = {
  Sun: "सूर्य", Moon: "चंद्र", Mars: "मंगल", Mercury: "बुध",
  Jupiter: "बृहस्पति (गुरु)", Venus: "शुक्र", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु"
};

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HI = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

function getLahiriAyanamsaLocal(date) {
  const yr = date.getFullYear() + (date.getMonth() * 30 + date.getDate()) / 365.25;
  return 23.85 + (yr - 2000) * 0.01397;
}

function getSiderealTransitSign(body, date) {
  const time = new AstroTime(date);
  const vec = GeoVector(body, time, false);
  const ecl = Ecliptic(vec);
  const tropicalLon = ((ecl.elon % 360) + 360) % 360;
  const siderealLon = ((tropicalLon - getLahiriAyanamsaLocal(date)) % 360 + 360) % 360;
  return Math.floor(siderealLon / 30);
}

function getHouseDistance(fromSignIdx, toSignIdx) {
  return ((toSignIdx - fromSignIdx + 12) % 12) + 1;
}

function formatOrdinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

const SPOUSE_TRAIT_BY_LINK = {
  Sun: {
    en: "Dignified, self-respecting, leadership-oriented, radiant personality with strong family values or governmental links.",
    hi: "तेजस्वी, स्वाभिमानी, नेतृत्व क्षमता से परिपूर्ण और प्रशासन या सम्मानित कुल से जुड़ा व्यक्तित्व।"
  },
  Moon: {
    en: "Emotionally warm, nurturing, gentle, family-loving, imaginative, and deeply intuitive.",
    hi: "अत्यंत स्नेही, संवेदनशील, देखभाल करने वाला, कलात्मक और पारिवारिक भावनाओं से जुड़ा स्वभाव।"
  },
  Mars: {
    en: "Dynamic, courageous, independent, athletic or technically sharp, straightforward and protective.",
    hi: "ऊर्जावान, साहसी, स्पष्टवादी, तकनीकी/खेल या प्रशासन में कुशल तथा रक्षक स्वभाव।"
  },
  Mercury: {
    en: "Youthful, witty, articulate, commercially astute, well-read, and harmonious in conversation.",
    hi: "युवा दिखने वाला, वाक्पटु, बुद्धिमान, हास्य-विनोदी, सुशिक्षित व व्यापारिक सूझबूझ वाला।"
  },
  Jupiter: {
    en: "Wise, ethical, dignified, well-educated, calm advisor who brings luck, wisdom, and prosperity after marriage.",
    hi: "ज्ञानी, नीतिनिष्ठ, सुशिक्षित, शांत व गंभीर मार्गदर्शक जो विवाह उपरांत भाग्योदय लाते हैं।"
  },
  Venus: {
    en: "Graceful, aesthetically refined, charming, diplomatic, fond of beauty, comfort, and heartfelt romance.",
    hi: "सौम्य, आकर्षक, कलाप्रेमी, सौंदर्यबोधी और दांपत्य जीवन में प्रेम व सुख भरने वाला।"
  },
  Saturn: {
    en: "Mature, grounded, highly responsible, hardworking, loyal for life, and either slightly older or exceptionally wise for their age.",
    hi: "परिपक्व, कर्मठ, अत्यधिक जिम्मेदार, गंभीर व जीवनभर साथ निभाने वाला विश्वसनीय जीवनसाथी।"
  },
  Rahu: {
    en: "Unconventional, modern, charismatic, ambitious, possibly from a distant region, diverse cultural background, or global career.",
    hi: "आधुनिक विचारों वाला, करिश्माई, महत्वाकांक्षी, अथवा दूर शहर/विदेश या भिन्न सांस्कृतिक परिवेश से जुड़ा।"
  },
  Ketu: {
    en: "Spiritually inclined, philosophical, detail-oriented, minimalist, quietly brilliant, and sincere.",
    hi: "आध्यात्मिक, गहन चिंतक, सादगी पसंद, सूक्ष्म विश्लेषक व अत्यंत सत्यनिष्ठ स्वभाव।"
  }
};

const PROFESSION_BY_PLANET_10TH = {
  Sun: { en: "Government Administration, Civil Services, Executive Leadership & Policy", hi: "प्रशासनिक सेवा, सरकारी विभाग, उच्च प्रबंधन व नीति निर्माण" },
  Moon: { en: "Healthcare, Hospitality, Psychology, Public Relations & Marine/Food Enterprise", hi: "चिकित्सा, आतिथ्य (Hospitality), मनोविज्ञान, जनसंपर्क व जल/खाद्य व्यवसाय" },
  Mars: { en: "Engineering, Surgery/Medicine, Defense/Police, Real Estate & Sports Tech", hi: "इंजीनियरिंग, शल्य चिकित्सा, रक्षा/पुलिस सेवा, रियल एस्टेट व निर्माण" },
  Mercury: { en: "IT/Software, Banking, Chartered Accountancy, Auditing, Media & Commerce", hi: "आईटी/सॉफ्टवेयर, बैंकिंग, सीए/अकाउंटिंग, मीडिया, लेखन व व्यापार" },
  Jupiter: { en: "Law/Judiciary, Higher Academia, Finance Advisory, Consultancy & Spiritual Leadership", hi: "विधि/वकालत, उच्च शिक्षा, वित्तीय सलाहकार, कंसल्टेंसी व मार्गदर्शन" },
  Venus: { en: "Architecture, Fashion/Luxury Brands, Design, Film/Media & Corporate Diplomacy", hi: "आर्किटेक्चर, फैशन/लक्जरी, इंटीरियर डिजाइन, कला व कॉर्पोरेट कंसल्टिंग" },
  Saturn: { en: "Infrastructure, Manufacturing, Industrial Management, Legal Compliance & Real Estate", hi: "उद्योग, मैन्युफैक्चरिंग, अवसंरचना, कानून व दीर्घकालिक कॉर्पोरेट प्रबंधन" },
  Rahu: { en: "Global MNCs, AI/Data Science, Pharmaceuticals, Aviation & Foreign Trade", hi: "ग्लोबल एमएनसी, एआई/डेटा साइंस, फार्मा, एविएशन व अंतरराष्ट्रीय व्यापार" },
  Ketu: { en: "Scientific Research, Deep Tech, Holistic Healing, Mathematics & Esoteric Advisory", hi: "वैज्ञानिक शोध, डीप-टेक, आयुर्वेद/हीलिंग, गणित व ज्योतिष/आध्यात्म" }
};

/**
 * Computes exact Nadi Jyotish Shastra (Bhrigu Nandi Nadi) Marriage Prediction
 * using real natal longitudes + multi-year astronomical transit scanning.
 */
export function calculateNadiMarriagePrediction({
  name = "Native",
  gender = "male",
  dob = "1995-01-01",
  planets,
  planetData,
  ascSignIdx = 0,
  lang = "en"
}) {
  const isHi = lang === "hi";
  if (!planets) return null;

  const isFemale = gender === "female";
  const jeevaKaraka = isFemale ? "Venus" : "Jupiter";
  const spouseKaraka = isFemale ? "Mars" : "Venus";

  const jeevaLon = planets[jeevaKaraka] ?? 0;
  const spouseLon = planets[spouseKaraka] ?? 0;
  const jeevaSignIdx = Math.floor(((jeevaLon % 360) + 360) % 360 / 30);
  const spouseSignIdx = Math.floor(((spouseLon % 360) + 360) % 360 / 30);
  const seventhSignIdx = (ascSignIdx + 6) % 12;

  const jeevaSign = NADI_SIGNS[jeevaSignIdx];
  const spouseSign = NADI_SIGNS[spouseSignIdx];

  // 1. Marriage Promise Check (Jeeva -> Spouse Karaka distance)
  const jeevaToSpouseHouse = getHouseDistance(jeevaSignIdx, spouseSignIdx);
  const promisingHouses = new Set([1, 2, 3, 5, 7, 9, 11, 12]);
  const isDirectlyPromised = promisingHouses.has(jeevaToSpouseHouse);

  // Check all planets' BNN Nadi links to Spouse Karaka (1-5-9 Trikona, 7 Opposition, 2-12 Progression)
  const trinalLinks = [];      // Houses 1, 5, 9 from Spouse Karaka
  const oppositionLinks = [];  // House 7 from Spouse Karaka
  const adjacentLinks = [];    // Houses 2, 12 from Spouse Karaka

  const planetOrder = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
  planetOrder.forEach(pName => {
    if (pName === spouseKaraka) return;
    const pLon = planets[pName];
    if (pLon === undefined) return;
    const pSignIdx = Math.floor(((pLon % 360) + 360) % 360 / 30);
    const relHouse = getHouseDistance(spouseSignIdx, pSignIdx);

    if ([1, 5, 9].includes(relHouse)) {
      trinalLinks.push({ planet: pName, relHouse, signIdx: pSignIdx, sign: NADI_SIGNS[pSignIdx] });
    } else if (relHouse === 7) {
      oppositionLinks.push({ planet: pName, relHouse, signIdx: pSignIdx, sign: NADI_SIGNS[pSignIdx] });
    } else if ([2, 12].includes(relHouse)) {
      adjacentLinks.push({ planet: pName, relHouse, signIdx: pSignIdx, sign: NADI_SIGNS[pSignIdx] });
    }
  });

  const allInfluencingPlanets = [...trinalLinks, ...oppositionLinks, ...adjacentLinks].map(x => x.planet);
  const hasJupiterLink = trinalLinks.some(x => x.planet === "Jupiter") || oppositionLinks.some(x => x.planet === "Jupiter") || adjacentLinks.some(x => x.planet === "Jupiter");
  const hasSaturnLink = allInfluencingPlanets.includes("Saturn");
  const hasRahuLink = allInfluencingPlanets.includes("Rahu");
  const hasKetuLink = allInfluencingPlanets.includes("Ketu");

  // 2. Promise & Timing Classification
  let promiseStatusEn = "";
  let promiseStatusHi = "";
  let timingCategory = "balanced"; // "timely", "balanced", "mature"

  if (isDirectlyPromised) {
    const ord = formatOrdinal(jeevaToSpouseHouse);
    if (hasJupiterLink && !hasSaturnLink && !hasKetuLink) {
      timingCategory = "timely";
      promiseStatusEn = `Strong Nadi Promise (${ord} link from ${jeevaKaraka} to ${spouseKaraka}): Timely & Blessed Union (Ages 22–26).`;
      promiseStatusHi = `प्रबल नाड़ी विवाह योग (${PLANET_HI[jeevaKaraka]} से ${PLANET_HI[spouseKaraka]} ${jeevaToSpouseHouse}वें स्थान में): समयबद्ध व सुखद विवाह (२२–२६ वर्ष की आयु में प्रबल योग)।`;
    } else if (hasSaturnLink) {
      timingCategory = "mature";
      promiseStatusEn = `Fated Karmic Promise (${ord} link with Saturn seal): Saturn ensures an enduring, stable marriage after professional maturity (Ages 27–33).`;
      promiseStatusHi = `सुदृढ़ कर्मिक नाड़ी योग (${jeevaToSpouseHouse}वें संबंध पर शनि की मुहर): शनि करियर व परिपक्वता के बाद अत्यंत स्थायी व निष्ठावान विवाह प्रदान करते हैं (२७–३३ वर्ष)।`;
    } else {
      timingCategory = "balanced";
      promiseStatusEn = `Clear Nadi Promise (${ord} link from ${jeevaKaraka} to ${spouseKaraka}): Harmonious marriage activation during peak Jupiter transit (Ages 24–29).`;
      promiseStatusHi = `स्पष्ट नाड़ी विवाह योग (${PLANET_HI[jeevaKaraka]} से ${PLANET_HI[spouseKaraka]} ${jeevaToSpouseHouse}वें भाव में): गुरु के शुभ गोचर में विवाह सुनिश्चित है (२४–२९ वर्ष)।`;
    }
  } else {
    const ord = formatOrdinal(jeevaToSpouseHouse);
    if (hasJupiterLink) {
      timingCategory = "mature";
      promiseStatusEn = `Conditional Nadi Delay (${ord} challenging axis), Cancelled by Guru's Trinal Blessing: Marriage manifests smoothly once Saturn & Jupiter double-transit aligns.`;
      promiseStatusHi = `नाड़ी विलंब योग (${jeevaToSpouseHouse}वां चुनौतीपूर्ण अंतर), परंतु गुरु की त्रिकोण दृष्टि से दोष भंग: गुरु-शनि के संयुक्त गोचर में शुभ विवाह योग बनता है।`;
    } else {
      timingCategory = "mature";
      promiseStatusEn = `Karmic Test Axis (${ord} distance between ${jeevaKaraka} and ${spouseKaraka}): Requires conscious flexibility and Nadi remedies; matures into a deeply loyal bond later in life.`;
      promiseStatusHi = `कर्म-परीक्षा नाड़ी योग (${PLANET_HI[jeevaKaraka]} व ${PLANET_HI[spouseKaraka]} के बीच ${jeevaToSpouseHouse}वां अंतर): धैर्य व नाड़ी उपायों से विलंब समाप्त होकर स्थायी वैवाहिक सुख प्राप्त होता है।`;
    }
  }

  // 3. Exact Astronomical Transit Scanner (Real Jupiter & Saturn Trines!)
  const birthDateObj = new Date(dob || "1995-01-01");
  const birthYear = isNaN(birthDateObj.getFullYear()) ? 1995 : birthDateObj.getFullYear();
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0..11

  // Determine earliest plausible Nadi start year
  const minMarriageAge = timingCategory === "timely" ? 22 : (timingCategory === "mature" ? 26 : 24);
  const scanStartYear = Math.max(birthYear + minMarriageAge, currentYear);
  const scanEndYear = Math.max(scanStartYear + 8, currentYear + 8);

  const monthlyScores = [];

  for (let yr = scanStartYear; yr <= scanEndYear; yr++) {
    for (let mo = 0; mo < 12; mo++) {
      // Skip months already in the past relative to current date
      if (yr === currentYear && mo < currentMonth) continue;

      const sampleDate = new Date(Date.UTC(yr, mo, 15, 12, 0, 0));
      const tJupSign = getSiderealTransitSign(Body.Jupiter, sampleDate);
      const tSatSign = getSiderealTransitSign(Body.Saturn, sampleDate);
      const tSunSign = getSiderealTransitSign(Body.Sun, sampleDate);
      const tSpouseSign = getSiderealTransitSign(isFemale ? Body.Mars : Body.Venus, sampleDate);

      // Nadi Trine / Axis Checks from Transit Jupiter
      const jupToSpouseDist = getHouseDistance(spouseSignIdx, tJupSign);
      const jupToJeevaDist = getHouseDistance(jeevaSignIdx, tJupSign);
      const jupTo7thDist = getHouseDistance(seventhSignIdx, tJupSign);

      const jupHitsSpouse = [1, 5, 7, 9].includes(jupToSpouseDist);
      const jupHits7th = [1, 5, 7, 9].includes(jupTo7thDist);
      const jupHitsJeeva = [1, 5, 7, 9].includes(jupToJeevaDist);

      // Saturn Double Transit Seal (1, 3, 7, 10 Parashari aspect OR 1, 5, 9 BNN trine on Spouse Karaka / 7th / Jeeva)
      const satToSpouseDist = getHouseDistance(spouseSignIdx, tSatSign);
      const satTo7thDist = getHouseDistance(seventhSignIdx, tSatSign);
      const satToJeevaDist = getHouseDistance(jeevaSignIdx, tSatSign);
      const satHitsSpouse = [1, 3, 5, 7, 9, 10].includes(satToSpouseDist);
      const satHits7th = [1, 3, 5, 7, 9, 10].includes(satTo7thDist);
      const satHitsJeeva = [1, 3, 5, 7, 9, 10].includes(satToJeevaDist);

      // Micro trigger: Sun or Venus/Mars activating Spouse Karaka / Jeeva via 1, 5, 7, 9
      const sunHitsSpouse = [1, 5, 7, 9].includes(getHouseDistance(spouseSignIdx, tSunSign));
      const karakaHitsJeeva = [1, 5, 7, 9].includes(getHouseDistance(jeevaSignIdx, tSpouseSign));

      let score = 0;
      if (jupHitsSpouse) score += 42;
      else if (jupHits7th) score += 28;
      if (jupHitsJeeva) score += 20;

      if (satHitsSpouse) score += 24;
      else if (satHits7th) score += 16;
      if (satHitsJeeva) score += 10;

      if (sunHitsSpouse) score += 8;
      if (karakaHitsJeeva) score += 7;

      const isDoubleTransit = (jupHitsSpouse || jupHits7th || jupHitsJeeva) && (satHitsSpouse || satHits7th);

      monthlyScores.push({
        yr,
        mo,
        age: yr - birthYear,
        score,
        isDoubleTransit,
        jupHitsSpouse,
        jupHits7th,
        satHitsSpouse,
        satHits7th,
        sunHitsSpouse,
        karakaHitsJeeva,
        tJupSign,
        tSatSign,
        jupToSpouseDist
      });
    }
  }

  // Group contiguous months with score >= threshold into sharp single-Guru-sign prediction windows
  const extractWindows = (threshold) => {
    const windows = [];
    let currentWin = null;

    monthlyScores.forEach(m => {
      const sameJupSign = currentWin && currentWin.jupSignIdx === m.tJupSign;
      if (m.score >= threshold) {
        if (!currentWin || !sameJupSign) {
          if (currentWin) windows.push(currentWin);
          currentWin = {
            jupSignIdx: m.tJupSign,
            startYr: m.yr,
            startMo: m.mo,
            endYr: m.yr,
            endMo: m.mo,
            maxScore: m.score,
            doubleTransitMonths: m.isDoubleTransit ? 1 : 0,
            peakMonths: m.sunHitsSpouse || m.karakaHitsJeeva ? [`${MONTHS_EN[m.mo]} ${m.yr}`] : [],
            peakMonthsHi: m.sunHitsSpouse || m.karakaHitsJeeva ? [`${MONTHS_HI[m.mo]} ${m.yr}`] : [],
            sampleJupSign: NADI_SIGNS[m.tJupSign],
            sampleSatSign: NADI_SIGNS[m.tSatSign],
            jupRelHouse: m.jupToSpouseDist,
            monthsCount: 1
          };
        } else {
          currentWin.endYr = m.yr;
          currentWin.endMo = m.mo;
          currentWin.monthsCount += 1;
          if (m.score > currentWin.maxScore) {
            currentWin.maxScore = m.score;
            currentWin.sampleJupSign = NADI_SIGNS[m.tJupSign];
            currentWin.sampleSatSign = NADI_SIGNS[m.tSatSign];
            currentWin.jupRelHouse = m.jupToSpouseDist;
          }
          if (m.isDoubleTransit) currentWin.doubleTransitMonths += 1;
          if ((m.sunHitsSpouse || m.karakaHitsJeeva) && currentWin.peakMonths.length < 4) {
            currentWin.peakMonths.push(`${MONTHS_EN[m.mo]} ${m.yr}`);
            currentWin.peakMonthsHi.push(`${MONTHS_HI[m.mo]} ${m.yr}`);
          }
        }
      } else if (currentWin) {
        windows.push(currentWin);
        currentWin = null;
      }
    });
    if (currentWin) windows.push(currentWin);
    return windows;
  };

  let rawWindows = extractWindows(65);
  if (rawWindows.length === 0) rawWindows = extractWindows(45);
  if (rawWindows.length === 0) rawWindows = extractWindows(30);

  // Format top 3 windows cleanly, prioritizing Double Transit & highest scores
  const formattedWindows = rawWindows
    .filter(w => w.monthsCount >= 2 || rawWindows.length <= 2)
    .slice(0, 4)
    .map((w, idx) => {
      const rangeEn = w.startYr === w.endYr
        ? `${MONTHS_EN[w.startMo]} – ${MONTHS_EN[w.endMo]} ${w.startYr}`
        : `${MONTHS_EN[w.startMo]} ${w.startYr} – ${MONTHS_EN[w.endMo]} ${w.endYr}`;
      const rangeHi = w.startYr === w.endYr
        ? `${MONTHS_HI[w.startMo]} – ${MONTHS_HI[w.endMo]} ${w.startYr}`
        : `${MONTHS_HI[w.startMo]} ${w.startYr} – ${MONTHS_HI[w.endMo]} ${w.endYr}`;

      const startAge = w.startYr - birthYear;
      const endAge = w.endYr - birthYear;
      const ageLabelEn = startAge === endAge ? `Age ${startAge}` : `Ages ${startAge}–${endAge}`;
      const ageLabelHi = startAge === endAge ? `आयु ${startAge} वर्ष` : `आयु ${startAge}–${endAge} वर्ष`;

      const prob = Math.min(96, Math.max(74, w.maxScore + (w.doubleTransitMonths > 0 ? 6 : 0)));
      const isDouble = w.doubleTransitMonths > 0;

      const ordJup = formatOrdinal(w.jupRelHouse);
      const reasonEn = isDouble
        ? `Double-Transit Lock: Transit Jupiter in ${w.sampleJupSign.name} (${ordJup} from Natal ${spouseKaraka}) + Transit Saturn in ${w.sampleSatSign.name} sealing the union.`
        : `Guru Trinal Activation: Transit Jupiter in ${w.sampleJupSign.name} (${ordJup} from Natal ${spouseKaraka}) blessing marital culmination.`;

      const reasonHi = isDouble
        ? `द्वि-गोचर महायोग: गोचर गुरु ${w.sampleJupSign.hi} (जन्म ${PLANET_HI[spouseKaraka]} से ${w.jupRelHouse}वां त्रिकोण) + गोचर शनि ${w.sampleSatSign.hi} की संयुक्त स्वीकृति।`
        : `गुरु त्रिकोण सक्रियता: गोचर गुरु ${w.sampleJupSign.hi} में होकर जन्म के ${PLANET_HI[spouseKaraka]} को ${w.jupRelHouse}वें भाव से शुभ सक्रिय कर रहे हैं।`;

      return {
        rank: idx + 1,
        rangeEn,
        rangeHi,
        ageLabelEn,
        ageLabelHi,
        probability: prob,
        isDoubleTransit: isDouble,
        peakSubMonthsEn: w.peakMonths.length > 0 ? w.peakMonths.join(", ") : rangeEn,
        peakSubMonthsHi: w.peakMonthsHi.length > 0 ? w.peakMonthsHi.join(", ") : rangeHi,
        reasonEn,
        reasonHi
      };
    });

  // Sort a copy or keep chronological? Chronological order is best for marriage prediction! Keep chronological (`rawWindows` is chronological), and also identify the highest probability window!
  const bestWindow = [...formattedWindows].sort((a, b) => b.probability - a.probability)[0] || formattedWindows[0];

  // 4. Spouse Profile from Nadi Trinal Network + 10th from Spouse Karaka
  const dominantTraitLink = trinalLinks[0] || oppositionLinks[0] || adjacentLinks[0];
  const dominantTraitPlanet = dominantTraitLink ? dominantTraitLink.planet : spouseSign.lord;
  const traitMeta = SPOUSE_TRAIT_BY_LINK[dominantTraitPlanet] || SPOUSE_TRAIT_BY_LINK[spouseKaraka];

  // Profession: 10th sign from Spouse Karaka
  const tenthFromSpouseIdx = (spouseSignIdx + 9) % 12;
  const tenthFromSpouseSign = NADI_SIGNS[tenthFromSpouseIdx];
  // Check if any planet occupies 10th from Spouse Karaka (or trines to it)
  let professionPlanet = tenthFromSpouseSign.lord;
  for (const pName of planetOrder) {
    const pSign = Math.floor(((planets[pName] % 360) + 360) % 360 / 30);
    if (pSign === tenthFromSpouseIdx) {
      professionPlanet = pName;
      break;
    }
  }
  const professionMeta = PROFESSION_BY_PLANET_10TH[professionPlanet] || PROFESSION_BY_PLANET_10TH.Mercury;

  // Direction & Distance from Spouse Karaka sign element + modality
  const distanceNoteEn = spouseSign.modality === "Movable"
    ? "Away from birthplace / Different city or abroad relocation after marriage"
    : spouseSign.modality === "Fixed"
    ? "Same city, native state, or familiar cultural community"
    : "Moderate distance / Metro hub or academic/professional corridor";
  const distanceNoteHi = spouseSign.modality === "Movable"
    ? "जन्मस्थान से दूर, अन्य शहर अथवा विवाह उपरांत स्थान परिवर्तन/विदेश योग"
    : spouseSign.modality === "Fixed"
    ? "स्वयं के गृह नगर, आसपास के क्षेत्र अथवा परिचित पारिवारिक परिवेश से"
    : "मध्यम दूरी, महानगर अथवा शैक्षिक/व्यावसायिक केंद्र से जुड़ा जीवनसाथी";

  // Love vs Arranged hint from Nadi perspective
  const loveIndicators = [hasRahuLink, allInfluencingPlanets.includes("Moon"), allInfluencingPlanets.includes("Mars") && !isFemale, allInfluencingPlanets.includes("Venus") && isFemale].filter(Boolean).length;
  const nadiUnionStyleEn = loveIndicators >= 1
    ? "Nadi Trine shows strong personal attraction & self-choice (Love or Love-cum-Arranged union with Rahu/Moon/Mars-Venus chemistry)."
    : "Nadi Alignment emphasizes traditional Dharma & family elders' blessings (Jupiter/Saturn guided auspicious alliance).";
  const nadiUnionStyleHi = loveIndicators >= 1
    ? "नाड़ी त्रिकोण में व्यक्तिगत आकर्षण, मित्रता व मनपसंद जीवनसाथी चुनने (प्रेम अथवा प्रेम-सह-पारिवारिक विवाह) के प्रबल संकेत हैं।"
    : "नाड़ी चक्र में गुरु व शनि के संस्कारों के कारण पारिवारिक सहमति, कुल-मर्यादा व बड़ों के आशीर्वाद से विवाह के उत्तम योग हैं।";

  // 5. Targeted Nadi Remedies
  const remediesEn = [];
  const remediesHi = [];

  if (hasSaturnLink) {
    remediesEn.push({
      title: "Dissolve Saturn Karmic Delay (Shani-Shukra/Mangal Shanti)",
      desc: "Light a sesame/mustard oil lamp near a Peepal tree on Saturday evenings and respectfully assist elderly couples or underprivileged laborers."
    });
    remediesHi.push({
      title: "शनि-नाड़ी विलंब शांति उपाय",
      desc: "प्रत्येक शनिवार सायंकाल पीपल वृक्ष के नीचे सरसों के तेल का दीपक जलाएं तथा बुजुर्गों व जरूरतमंदों की निस्वार्थ सेवा करें।"
    });
  }
  if (hasRahuLink || hasKetuLink) {
    remediesEn.push({
      title: "Clear Rahu-Ketu Nadi Confusion (Durga & Ganesha Kavach)",
      desc: "Chant Swayamvara Parvati Mantra or offer Durva grass to Lord Ganesha on Wednesdays to remove sudden misunderstandings in marriage talks."
    });
    remediesHi.push({
      title: "राहु-केतु नाड़ी भ्रम निवारण",
      desc: "बुधवार को भगवान श्री गणेश को २१ दूर्वा अर्पित करें तथा माता दुर्गा की आराधना करें—इससे विवाह वार्ता में आने वाली अचानक रुकावटें दूर होती हैं।"
    });
  }
  if (!isDirectlyPromised) {
    remediesEn.push({
      title: `Harmonize ${jeevaKaraka}–${spouseKaraka} (${jeevaToSpouseHouse}th Axis Parihara)`,
      desc: `Observe Thursday fasts or offer yellow chana dal and bananas at a Vishnu temple to strengthen Jupiter's bridge to your spouse karaka.`
    });
    remediesHi.push({
      title: `${PLANET_HI[jeevaKaraka]}–${PLANET_HI[spouseKaraka]} (${jeevaToSpouseHouse}वां अंतर परिहार)`,
      desc: "गुरुवार को भगवान श्री विष्णु को पीले पुष्प व चने की दाल अर्पित करें ताकि गुरु की अमृत दृष्टि से नाड़ी विवाह बाधा शांत हो।"
    });
  }

  // Universal Karaka Remedy tailored by gender
  if (isFemale) {
    remediesEn.push({
      title: "Pati Karaka Mangala & Gauri-Shankar Upay",
      desc: "Worship Goddess Gauri & Lord Shiva together on Mondays; recite Parvati Swayamvara Mantra and offer red flowers on Tuesdays for a devoted husband."
    });
    remediesHi.push({
      title: "पति कारक मंगल व गौरी-शंकर आराधना",
      desc: "सोमवार को शिव-पार्वती पूजन (स्वयंवर पार्वती मंत्र) करें व मंगलवार को हनुमान चालीसा पाठ कर लाल पुष्प अर्पित करें।"
    });
  } else {
    remediesEn.push({
      title: "Kalatra Karaka Shukra & Lakshmi-Narayana Upay",
      desc: "Offer white fragrant flowers or kheer on Fridays to Goddess Maha Lakshmi / Parvati; respect women and recite 'Om Shum Shukraya Namah' 108 times."
    });
    remediesHi.push({
      title: "कलत्र कारक शुक्र व लक्ष्मी-नारायण आराधना",
      desc: "शुक्रवार को मां लक्ष्मी व गौरी को सफेद पुष्प या खीर अर्पित करें और 'ॐ शुं शुक्राय नमः' का १०८ बार जप करें।"
    });
  }

  return {
    methodology: "Bhrigu Nandi Nadi (BNN)",
    nativeName: name,
    gender,
    jeevaKaraka: {
      planet: jeevaKaraka,
      planetHi: PLANET_HI[jeevaKaraka],
      sign: jeevaSign.name,
      signSanskrit: jeevaSign.sanskrit,
      signHi: jeevaSign.hi
    },
    spouseKaraka: {
      planet: spouseKaraka,
      planetHi: PLANET_HI[spouseKaraka],
      sign: spouseSign.name,
      signSanskrit: spouseSign.sanskrit,
      signHi: spouseSign.hi
    },
    jeevaToSpouseHouse,
    isDirectlyPromised,
    promiseStatus: isHi ? promiseStatusHi : promiseStatusEn,
    timingCategory,
    trinalPlanets: trinalLinks.map(x => ({
      planet: x.planet,
      planetHi: PLANET_HI[x.planet],
      relHouse: x.relHouse,
      sign: x.sign.name,
      signHi: x.sign.hi
    })),
    adjacentAndOppositionPlanets: [...oppositionLinks, ...adjacentLinks].map(x => ({
      planet: x.planet,
      planetHi: PLANET_HI[x.planet],
      relHouse: x.relHouse,
      sign: x.sign.name,
      signHi: x.sign.hi
    })),
    exactWindows: formattedWindows,
    topWindow: bestWindow || null,
    spouseProfile: {
      dominantInfluencer: dominantTraitPlanet,
      dominantInfluencerHi: PLANET_HI[dominantTraitPlanet] || dominantTraitPlanet,
      traits: isHi ? traitMeta.hi : traitMeta.en,
      profession: isHi ? professionMeta.hi : professionMeta.en,
      professionSource: isHi
        ? `${PLANET_HI[spouseKaraka]} से १०वें भाव (${tenthFromSpouseSign.hi}) व कारक ग्रह ${PLANET_HI[professionPlanet]} पर आधारित`
        : `Decoded from 10th sign (${tenthFromSpouseSign.name}) from ${spouseKaraka} & ${professionPlanet}`,
      direction: isHi ? spouseSign.dirHi : spouseSign.dirEn,
      distance: isHi ? distanceNoteHi : distanceNoteEn,
      unionStyle: isHi ? nadiUnionStyleHi : nadiUnionStyleEn
    },
    remedies: isHi ? remediesHi : remediesEn
  };
}
