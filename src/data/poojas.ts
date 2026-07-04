import kaalsarp from "@/assets/pooja-kaalsarp.png";
import mangal from "@/assets/mangaldosh.jpeg";
import mahamrityunjay from "@/assets/rudra.webp";
import rudrabhishek from "@/assets/Rudraabhishek.webp";
import laghuRudra from "@/assets/laghurudra.png";
import sahasra from "@/assets/sahastrabhisek.webp";
import vivah from "@/assets/vivahdosh.webp";
import grahShanti from "@/assets/grahsantipuja.png";
import shipraSnan from "@/assets/pinddaan.png";
import bagulamukhi from "@/assets/baglamukhiAnusthan.webp";
import shaniDosh from "@/assets/ShaniPuja.webp";
import navchandi from "@/assets/navchandiPuja.webp";
import vastushanti from "@/assets/VastuShantiPuja.webp";
import kundli from "@/assets/kundali.jpeg";

export type Pooja = {
  slug: string;
  name: string;
  hindi: string;
  image: string;
  shortDescription: string;
  shortDescriptionHi: string;
  duration: string;
  whyImportant: string;
  whyImportantHi: string;
  problemsSolved: string[];
  problemsSolvedHi: string[];
  process: string;
  processHi: string;
  bestTime?: string;
};

export const poojas: Pooja[] = [
  
  {
    slug: "mahamrityunjay-jaap",
    name: "Mahamrityunjay Jaap",
    hindi: "महामृत्युंजय जाप",
    image: mahamrityunjay,
    shortDescription: "Sacred recitation of the Mahamrityunjay mantra 1.25 lakh times — for protection from untimely death and serious illness.",
    shortDescriptionHi: "महामृत्युंजय मंत्र का 1.25 लाख बार जाप — अकाल मृत्यु और गंभीर बीमारियों से रक्षा के लिए।",
    duration: "(1,3,5 or 11 days)",
    whyImportant: "The Mahamrityunjay Mantra is the most powerful healing and protective mantra given by Sage Markandeya.",
    whyImportantHi: "महामृत्युंजय मंत्र सबसे शक्तिशाली रक्षा और आरोग्य मंत्र है जो महर्षि मार्कण्डेय द्वारा दिया गया है।",
    problemsSolved: ["Serious or chronic illness", "Fear of untimely death", "Recovery after major surgery", "Mental disturbances"],
    problemsSolvedHi: ["गंभीर या पुरानी बीमारी", "अकाल मृत्यु का भय", "बड़ी सर्जरी के बाद रिकवरी", "मानसिक अशांति"],
    process: "Pandits chant the mantra 1,25,000 times over multiple days, followed by Rudrabhishek and havan.",
    processHi: "पंडित जी कई दिनों तक मंत्र का 1,25,000 बार जाप करते हैं, उसके बाद रुद्राभिषेक और हवन किया जाता है।",
    bestTime: "Any day (especially Mondays & Pradosh)",
  },
  {
    slug: "rudrabhishek",
    name: "Rudrabhishek Pooja",
    hindi: "रुद्राभिषेक पूजा",
    image: rudrabhishek,
    shortDescription: "Sacred bathing ritual of the Shiva lingam with milk, curd, ghee, honey, sugar and Ganga jal.",
    shortDescriptionHi: "शिवलिंग का दूध, दही, घी, शहद, शक्कर और गंगाजल से पवित्र अभिषेक।",
    duration: "1.5–2 hours",
    whyImportant: "One of the most powerful and beloved poojas of Lord Shiva performed at Mahakaleshwar.",
    whyImportantHi: "भगवान शिव की सबसे प्रिय और शक्तिशाली पूजाओं में से एक, महाकालेश्वर में की जाती है।",
    problemsSolved: ["Financial instability", "Negativity in home", "Career stagnation", "Lack of peace"],
    problemsSolvedHi: ["आर्थिक अस्थिरता", "घर में नकारात्मकता", "करियर में रुकावट", "मानसिक शांति की कमी"],
    process: "Panchamrit abhishek with Rudrashtadhyayi recitation.",
    processHi: "पंचामृत अभिषेक और रुद्राष्टाध्यायी का पाठ।",
    bestTime: "Mondays, Pradosh, Shravan, Mahashivratri",
  },
  {
    slug: "mangal-dosh-nivaran",
    name: "Mangal Dosh Nivaran Pooja",
    hindi: "मंगल दोष निवारण पूजा",
    image: mangal,
    shortDescription: "Performed at Mangalnath to remove Manglik dosh and obstacles in marriage.",
    shortDescriptionHi: "मंगल दोष निवारण के लिए मंगलनाथ में की जाने वाली पूजा।",
    duration: "2–3 hours",
    whyImportant: "Mangalnath is the birthplace of Mars — most powerful place for Mangal Dosh nivaran.",
    whyImportantHi: "मंगलनाथ मंगल ग्रह का जन्म स्थान है — मंगल दोष निवारण के लिए सबसे शक्तिशाली जगह।",
    problemsSolved: ["Delay in marriage", "Marital discord", "Aggressive temperament"],
    problemsSolvedHi: ["विवाह में देरी", "वैवाहिक कलह", "क्रोध प्रकृति"],
    process: "Bhaat pooja, Mangal Stotra and havan.",
    processHi: "भात पूजा, मंगल स्तोत्र और हवन।",
    bestTime: "Tuesdays",
  },
  {
    slug: "vivah-dosh-nivaran",
    name: "Vivah Dosh Nivaran Pooja",
    hindi: "विवाह दोष निवारण पूजा",
    image: vivah,
    shortDescription: "Removal of obstacles to marriage and ensuring harmonious married life.",
    shortDescriptionHi: "विवाह में आने वाली बाधाओं का निवारण और सुखी वैवाहिक जीवन के लिए।",
    duration: "3 hours",
    whyImportant: "Removes various doshas causing delay or problems in marriage.",
    whyImportantHi: "विवाह में देरी या समस्याएं पैदा करने वाले विभिन्न दोषों का निवारण।",
    problemsSolved: ["Late marriage", "Repeated marriage talk failures", "Marital tension"],
    problemsSolvedHi: ["देर से विवाह", "विवाह प्रस्तावों में बार-बार असफलता", "वैवाहिक तनाव"],
    process: "Swayamvara Parvati Stotra and Shiva-Parvati abhishek.",
    processHi: "स्वयंवर पार्वती स्तोत्र और शिव-पार्वती अभिषेक।",
  },
  {
    slug: "grah-shanti",
    name: "Grah Shanti Pooja",
    hindi: "ग्रह शांति पूजा",
    image: grahShanti,
    shortDescription: "Pacification of malefic planets at Navgrah Mandir.",
    shortDescriptionHi: "नवग्रह मंदिर में पीड़ित ग्रहों की शांति के लिए पूजा।",
    duration: "3–4 hours",
    whyImportant: "Remedial pooja for adverse planetary effects.",
    whyImportantHi: "प्रतिकूल ग्रह प्रभावों का निवारण करने वाली पूजा।",
    problemsSolved: ["Sade-sati", "Rahu-Ketu issues", "Career and mental problems"],
    problemsSolvedHi: ["साढ़ेसाती", "राहु-केतु दोष", "करियर और मानसिक समस्याएं"],
    process: "Navgraha mantra japa and havan.",
    processHi: "नवग्रह मंत्र जाप और हवन।",
  },
  {
    slug: "sahasra-abhishek",
    name: "Sahasra Abhishek",
    hindi: "सहस्राभिषेक",
    image: sahasra,
    shortDescription: "A grand abhishek of the Shiva lingam with one thousand kalashas of sacred water.",
    shortDescriptionHi: "शिवलिंग का एक हजार कलशों से grand अभिषेक।",
    duration: "Full day",
    whyImportant: "The most elaborate form of abhishek — performed for the highest attainment of grace, longevity, and complete protection.",
    whyImportantHi: "अभिषेक का सबसे विस्तृत रूप — सर्वोच्च कृपा, दीर्घायु और पूर्ण सुरक्षा प्राप्त करने के लिए किया जाता है।",
    problemsSolved: ["Major karmic blocks", "Multiple doshas in birth chart", "Deep spiritual progress"],
    problemsSolvedHi: ["बड़े कर्मिक ब्लॉक", "कुंडली में कई दोष", "गहरी आध्यात्मिक उन्नति"],
    process: "1,000 kalashas of Shipra water, milk and panchamrit are offered with continuous recitation of Rudra.",
    processHi: "1000 कलशों से क्षिप्रा जल, दूध और पंचामृत का अभिषेक, साथ में रुद्र पाठ।",
    bestTime: "Mondays, Pradosh, Shravan",
  },
  {
    slug: "kaal-sarp-dosh",
    name: "Kaal Sarp Dosh Nivaran Pooja",
    hindi: "काल सर्प दोष निवारण पूजा",
    image: kaalsarp,
    shortDescription: "The most famous and powerful pooja of Ujjain to nullify Kaal Sarp Yog.",
    shortDescriptionHi: "उज्जैन की सबसे प्रसिद्ध और शक्तिशाली पूजा — काल सर्प दोष निवारण।",
    duration: "3–4 hours",
    whyImportant: "Ujjain is considered the supreme place for Kaal Sarp Dosh nivaran.",
    whyImportantHi: "काल सर्प दोष निवारण के लिए उज्जैन को पृथ्वी पर सर्वोत्तम स्थान माना जाता है।",
    problemsSolved: ["Repeated obstacles", "Delays in marriage", "Health issues", "Bad luck"],
    problemsSolvedHi: ["बार-बार रुकावटें", "विवाह में देरी", "स्वास्थ्य समस्याएं", "दुर्भाग्य"],
    process: "Sankalp, Navagraha pooja, Rahu-Ketu shanti, abhishek and havan.",
    processHi: "संकल्प, नवग्रह पूजा, राहु-केतु शांति, अभिषेक और हवन।",
    bestTime: "Nag Panchami, Amavasya, Shravan",
  },
  {
    slug: "laghu-rudra",
    name: "Laghu Rudra Pooja",
    hindi: "लघु रुद्र पूजा",
    image: laghuRudra,
    shortDescription: "Recitation of Rudra eleven times for prosperity and obstacle removal.",
    shortDescriptionHi: "रुद्र का ग्यारह बार पाठ — समृद्धि और बाधाओं के निवारण के लिए।",
    duration: "4–5 hours",
    whyImportant: "Eleven times more powerful than single Rudrabhishek.",
    whyImportantHi: "एक रुद्राभिषेक से ग्यारह गुना अधिक शक्तिशाली।",
    problemsSolved: ["Major life obstacles", "New ventures", "Family disharmony"],
    problemsSolvedHi: ["जीवन की बड़ी बाधाएं", "नए कार्य", "परिवार में अशांति"],
    process: "Eleven pandits recite Rudra simultaneously with abhishek.",
    processHi: "ग्यारह पंडित एक साथ रुद्र पाठ करते हैं और अभिषेक चलता रहता है।",
  },
  {
    slug: "shipra-snan-pind-daan",
    name: "Shipra Snan & Pind Daan",
    hindi: "क्षिप्रा स्नान एवं पिंड दान",
    image: shipraSnan,
    shortDescription: "Holy bath in Shipra river followed by Pind Daan for ancestors.",
    shortDescriptionHi: "क्षिप्रा नदी में स्नान और पितरों के लिए पिंडदान।",
    duration: "Half day",
    whyImportant: "Washes sins and brings blessings of ancestors.",
    whyImportantHi: "पापों का नाश और पूर्वजों की कृपा प्राप्ति।",
    problemsSolved: ["Pitra Dosh", "Ancestral unrest", "Family problems"],
    problemsSolvedHi: ["पितृ दोष", "पूर्वजों की अशांति", "परिवारिक समस्याएं"],
    process: "Snan at sunrise + Pind Daan at Ram Ghat / Siddhavat.",
    processHi: "सूर्योदय के समय स्नान और राम घाट / सिद्धवट में पिंडदान।",
    bestTime: "Pitra Paksha, Amavasya",
  },

  {
    slug: "bagulamukhi-anushthan",
    name: "Bagulamukhi Anushthan",
    hindi: "बगुलामुखी अनुष्ठान",
    image: bagulamukhi,
    shortDescription: "Powerful tantric pooja to win over enemies and win court cases.",
    shortDescriptionHi: "शत्रु विजय और मुकदमों में विजय के लिए शक्तिशाली तांत्रिक पूजा।",
    duration: "3-11 days",
    whyImportant: "Goddess Bagulamukhi is known for paralysing enemies and removing obstacles.",
    whyImportantHi: "मां बगुलामुखी शत्रुओं को स्तंभित करने और बाधाओं को दूर करने के लिए प्रसिद्ध हैं।",
    problemsSolved: ["Legal problems", "Enemy harassment", "Black magic", "Court cases"],
    problemsSolvedHi: ["कानूनी समस्याएं", "शत्रु पीड़ा", "काला जादू", "मुकदमेबाजी"],
    process: "Special mantra jaap, homa and tantric rituals as per vidhi.",
    processHi: "विशेष मंत्र जाप, हवन और तांत्रिक विधि अनुसार अनुष्ठान।",
    bestTime: "Tuesday, Amavasya",
  },
  {
    slug: "shani-dosh-nivaran",
    name: "Shani Dosh Nivaran",
    hindi: "शनि दोष निवारण",
    image: shaniDosh,
    shortDescription: "Remedial pooja to pacify Lord Shani and reduce sade-sati effects.",
    shortDescriptionHi: "शनि दोष और साढ़ेसाती के प्रभाव को कम करने वाली पूजा।",
    duration: "1 day",
    whyImportant: "Lord Shani is the planet of karma and justice.",
    whyImportantHi: "शनि ग्रह कर्म और न्याय के देवता हैं।",
    problemsSolved: ["Sade-sati", "Career obstacles", "Financial losses", "Health issues"],
    problemsSolvedHi: ["साढ़ेसाती", "करियर में रुकावट", "आर्थिक हानि", "स्वास्थ्य समस्याएं"],
    process: "Shani mantra jaap, oil offering and Shani Stotra recitation.",
    processHi: "शनि मंत्र जाप, तेल चढ़ावा और शनि स्तोत्र पाठ।",
  },
  {
    slug: "navchandi-path",
    name: "Navchandi & Shatchandi Path",
    hindi: "नवचंडी एवं षटचंडी पाठ",
    image: navchandi,
    shortDescription: "Powerful Durga recitation for protection, victory and prosperity.",
    shortDescriptionHi: "रक्षा, विजय और समृद्धि के लिए दुर्गा सप्तशती का पाठ।",
    duration: "1-3 days",
    whyImportant: "One of the most powerful Durga sadhanas.",
    whyImportantHi: "दुर्गा की सबसे शक्तिशाली साधनाओं में से एक।",
    problemsSolved: ["Negative energy", "Obstacles", "Family protection"],
    problemsSolvedHi: ["नकारात्मक ऊर्जा", "बाधाएं", "परिवार की रक्षा"],
    process: "Complete recitation of Durga Saptashati with havan.",
    processHi: "दुर्गा सप्तशती का पूर्ण पाठ और हवन।",
  },
  {
    slug: "vastu-shanti",
    name: "Vastu Shanti Pooja",
    hindi: "वास्तु शांति पूजा",
    image: vastushanti,
    shortDescription: "Pooja to remove vastu dosh and bring peace & prosperity in home/business.",
    shortDescriptionHi: "घर या व्यवसाय में वास्तु दोष दूर करने और सुख-समृद्धि लाने वाली पूजा।",
    duration: "2-4 hours",
    whyImportant: "Removes negative energy from premises.",
    whyImportantHi: "भवन से नकारात्मक ऊर्जा को दूर करती है।",
    problemsSolved: ["Frequent illness", "Financial blockage", "Disputes in family"],
    problemsSolvedHi: ["बार-बार बीमारी", "आर्थिक रुकावट", "परिवार में कलह"],
    process: "Vastu puja, havan and directional balancing.",
    processHi: "वास्तु पूजा, हवन और दिशा संतुलन।",
  },
  {
    slug: "janam-kundli-vishleshan",
    name: "Janam Kundli Vishleshan",
    hindi: "जन्म कुंडली विश्लेषण",
    image: kundli,
    shortDescription: "Detailed birth chart analysis with remedies.",
    shortDescriptionHi: "जन्म कुंडली का विस्तृत विश्लेषण और उपाय।",
    duration: "1-2 hours",
    whyImportant: "Helps understand life patterns and remedies.",
    whyImportantHi: "जीवन की दिशा समझने और उपाय जानने में मदद करता है।",
    problemsSolved: ["Life confusion", "Career guidance", "Marriage timing"],
    problemsSolvedHi: ["जीवन की दिशा भ्रम", "करियर मार्गदर्शन", "विवाह का समय"],
    process: "Detailed kundli reading with planetary analysis.",
    processHi: "कुंडली का विस्तृत अध्ययन और ग्रह विश्लेषण।",
  },
];

export const getPooja = (slug: string) => poojas.find((p) => p.slug === slug);