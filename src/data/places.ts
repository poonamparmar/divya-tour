import mahakaleshwar from "@/assets/NewMahakal.webp";
import harsiddhi from "@/assets/harsiddhitemple.webp";
import kalBhairav from "@/assets/bherav.webp";
import ramghat from "@/assets/Ramghat.png";
import gadkalika from "@/assets/gadkalikaujjain.webp";
import bhartrihari from "@/assets/bhartrihari-caves.png";
import sandipani from "@/assets/sandipani.webp";
import badeGanesh from "@/assets/badeganeshujjain.webp";
import chintamanGanesh from "@/assets/Chintaman.webp";
import mangalnath from "@/assets/mangalmandir.webp";
import siddhavat from "@/assets/siddhavat.webp";
import kaliyadeh from "@/assets/kaliyadeh.png";
import banglamukhiDham from "@/assets/banglamukhidham.jpeg";
import ashtavinayak from "@/assets/Astvinayaka.jpeg";
import mahakallok from "@/assets/Mahakal-lok.png";

export type Place = {
  slug: string;
  name: string;
  nameHi?: string;
  hindi?: string;
  category: "Temple" | "Ghat" | "Heritage" | "Ashram" | "Cave";
  categoryHi?: string;
  shortDescription: string;
  shortDescriptionHi?: string;
  image: string;
  history: string;
  historyHi?: string;
  significance: string;
  significanceHi?: string;
  whyFamous: string[];
  whyFamousHi?: string[];
  timings?: string;
  timingsHi?: string;
  tips?: string[];
  tipsHi?: string[];
};

export const places: Place[] = [
  {
    slug: "mahakaleshwar-jyotirlinga",
    name: "Mahakaleshwar Jyotirlinga",
    nameHi: "महाकालेश्वर ज्योतिर्लिंग",
    hindi: "महाकालेश्वर ज्योतिर्लिंग",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "One of the 12 sacred Jyotirlingas — the only south-facing Shiva lingam in the world, where the famed Bhasma Aarti is performed at dawn.",
    shortDescriptionHi: "बारह ज्योतिर्लिंगों में से एक — विश्व का एकमात्र दक्षिणमुखी शिवलिंग, जहाँ प्रातः काल विश्वप्रसिद्ध भस्म आरती होती है।",
    image: mahakaleshwar,
    history:
      "Mahakaleshwar's history stretches back thousands of years and is mentioned in the Puranas, the Mahabharata, and the works of Kalidasa. The temple was destroyed by Iltutmish in 1235 CE and later rebuilt by the Maratha general Ranoji Shinde in 1734 CE. Ujjain itself, then known as Avantika, was the capital of King Vikramaditya — and Mahakal has long been considered the eternal ruler of this city of time.",
    historyHi:
      "महाकालेश्वर का इतिहास हजारों वर्षों पुराना है और इसका उल्लेख पुराणों, महाभारत तथा महाकवि कालिदास की रचनाओं में मिलता है। 1235 ईस्वी में इल्तुतमिश ने मंदिर को नष्ट किया, और 1734 में मराठा सेनापति राणोजी शिंदे ने इसका पुनर्निर्माण कराया। उज्जैन, जिसे प्राचीन काल में अवंतिका कहा जाता था, सम्राट विक्रमादित्य की राजधानी थी — और महाकाल को सदा से ही इस काल-नगरी का चिरंजीवी अधिपति माना गया है।",
    significance:
      "Mahakaleshwar is one of only twelve Jyotirlingas — self-manifested (Swayambhu) representations of Lord Shiva. It is the sole Jyotirlinga whose idol faces south (Dakshinamukhi), making it uniquely powerful for tantric worship and freedom from the fear of death. Lord Mahakal is regarded as the Kotwal (guardian) of Ujjain, and no king is permitted to spend the night within the city limits.",
    significanceHi:
      "महाकालेश्वर बारह ज्योतिर्लिंगों में से एक हैं — भगवान शिव के स्वयंभू स्वरूप। यह एकमात्र ऐसा ज्योतिर्लिंग है जिसकी मूर्ति दक्षिणमुखी है, जिससे यह तांत्रिक उपासना तथा अकाल मृत्यु के भय से मुक्ति के लिये अद्वितीय है। महाकाल को उज्जैन का कोटवाल माना जाता है — और कहा जाता है कि कोई भी राजा रात में इस नगरी की सीमा में नहीं रुक सकता।",
    whyFamous: [
      "Bhasma Aarti — the only temple in the world where Shiva is offered sacred ash at 4:00 AM daily",
      "South-facing (Dakshinmukhi) Shiva lingam — extremely rare and tantrically significant",
      "Swayambhu (self-manifested) Jyotirlinga — one of just twelve in all of India",
      "Worship here is believed to liberate devotees from the cycle of birth, death and rebirth",
    ],
    whyFamousHi: [
      "भस्म आरती — विश्व का एकमात्र मंदिर जहाँ प्रातः 4 बजे शिव को पवित्र भस्म चढ़ाई जाती है",
      "दक्षिणमुखी शिवलिंग — अत्यंत दुर्लभ एवं तांत्रिक दृष्टि से महत्त्वपूर्ण",
      "स्वयंभू ज्योतिर्लिंग — सम्पूर्ण भारत में मात्र बारह में से एक",
      "यहाँ की पूजा से जन्म-मृत्यु के चक्र से मुक्ति मिलती है",
    ],
    timings: "4:00 AM – 11:00 PM. Bhasma Aarti: 4:00 AM (advance booking required).",
    timingsHi: "प्रातः 4:00 – रात्रि 11:00। भस्म आरती: प्रातः 4:00 (अग्रिम बुकिंग आवश्यक)।",
    tips: [
      "Carry an Aadhaar / ID for Bhasma Aarti entry",
      "Mobile phones are not permitted inside the sanctum",
      "Wear traditional attire for premium darshan",
    ],
    tipsHi: [
      "भस्म आरती हेतु आधार / पहचान-पत्र अवश्य लाएं",
      "गर्भगृह में मोबाइल फोन वर्जित हैं",
      "प्रीमियम दर्शन के लिये पारम्परिक वस्त्र पहनें",
    ],
  },
  {
    slug: "mahakal-lok",
    name: "Mahakal Lok",
    nameHi: "महाकाल लोक",
    hindi: "महाकाल लोक",
    category: "Heritage",
    categoryHi: "ऐतिहासिक स्थल",
    shortDescription: "Grand 900+ meter spiritual corridor with magnificent statues and divine ambiance near Mahakaleshwar.",
    shortDescriptionHi: "महाकालेश्वर के पास बना भव्य 900 मीटर लंबा आध्यात्मिक कॉरिडोर, जहां विशाल मूर्तियां और दिव्य वातावरण है।",
    image: mahakallok,       // ← आप import करके नाम बदलना
    history: "Inaugurated in 2024, Mahakal Lok is a grand development project to enhance the spiritual experience around Mahakaleshwar Temple.",
    historyHi: "2024 में उद्घाटित महाकाल लोक, महाकालेश्वर मंदिर के चारों ओर आध्यात्मिक अनुभव को बढ़ाने के लिए बनाया गया भव्य प्रोजेक्ट है।",
    significance: "One of the longest temple corridors in India with beautiful lighting and sculptures.",
    significanceHi: "भारत के सबसे लंबे मंदिर कॉरिडोर में से एक, खूबसूरत रोशनी और मूर्तियों के साथ।",
    whyFamous: [
      "900+ meter long divine corridor",
      "Magnificent statues and modern spiritual architecture",
      "Evening light & sound experience"
    ],
    whyFamousHi: [
      "900 मीटर से अधिक लंबा दिव्य कॉरिडोर",
      "भव्य मूर्तियां और आधुनिक आध्यात्मिक वास्तुकला",
      "शाम में लाइट और साउंड अनुभव"
    ],
    timings: "Open 24 hours (corridor timing may vary)",
    timingsHi: "24 घंटे खुला (कॉरिडोर का समय अलग हो सकता है)",
    tips: ["Best visited in evening for lighting", "Maintain silence and devotion"],
    tipsHi: ["लाइटिंग के लिए शाम का समय सबसे अच्छा", "शांति और भक्ति बनाए रखें"],
  },
  {
    slug: "kal-bhairav-mandir",
    name: "Kal Bhairav Mandir",
    nameHi: "काल भैरव मंदिर",
    hindi: "काल भैरव मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "The Kotwal (guardian) of Ujjain — the only deity in the world who is offered liquor as prasad.",
    shortDescriptionHi: "उज्जैन के कोटवाल — विश्व के एकमात्र देवता जिन्हें मदिरा प्रसाद रूप में अर्पित की जाती है।",
    image: kalBhairav,
    history:
      "Mentioned in the Avanti Khanda of the Skanda Purana, this temple to Lord Kal Bhairav — a fierce form of Shiva — is said to be over a thousand years old. The current structure was built by King Bhadrasen. Eight Bhairavs are worshipped in tantric tradition; Kal Bhairav is the chief.",
    historyHi:
      "स्कन्द पुराण के अवंति खण्ड में वर्णित यह मंदिर भगवान काल भैरव — शिव के रौद्र स्वरूप — को समर्पित है और एक हजार वर्षों से अधिक प्राचीन माना जाता है। वर्तमान संरचना राजा भद्रसेन द्वारा निर्मित है। तांत्रिक परम्परा में आठ भैरव पूज्य हैं; उनमें काल भैरव प्रमुख हैं।",
    significance:
      "Kal Bhairav is the dwarpal (guardian) of Ujjain — Mahakal rules the city, but Bhairav protects it. Worship here is said to remove fear, untimely death (akaal mrityu), enemies, and tantric afflictions. Devotees offer liquor in a steel bowl held to the deity's lips — and the offering miraculously disappears.",
    significanceHi:
      "काल भैरव उज्जैन के द्वारपाल हैं — महाकाल नगरी के अधिपति हैं, और भैरव इसके रक्षक। यहाँ की पूजा भय, अकाल मृत्यु, शत्रु बाधा एवं तांत्रिक कष्टों का निवारण करती है। भक्तगण भगवान के मुख से लगायी गयी कटोरी में मदिरा अर्पित करते हैं — जो चमत्कारिक रूप से लुप्त हो जाती है।",
    whyFamous: [
      "Only deity in India who accepts madira (liquor) as offering",
      "Kotwal of Ujjain — protector of the sacred city",
      "Removes fear of death, black magic and enemies",
      "Mentioned in the Skanda Purana",
    ],
    whyFamousHi: [
      "भारत के एकमात्र देवता जो मदिरा का भोग ग्रहण करते हैं",
      "उज्जैन के कोटवाल — पवित्र नगरी के रक्षक",
      "मृत्यु भय, तंत्र-मंत्र एवं शत्रु बाधा का निवारण",
      "स्कन्द पुराण में वर्णित",
    ],
    timings: "6:00 AM – 9:00 PM",
    timingsHi: "प्रातः 6:00 – रात्रि 9:00",
  },
  {
    slug: "harsiddhi-mata-mandir",
    name: "Harsiddhi Mata Mandir",
    nameHi: "हरसिद्धि माता मंदिर",
    hindi: "हरसिद्धि माता मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "One of the 51 Shakti Peethas — where the elbow of Goddess Sati is believed to have fallen.",
    shortDescriptionHi: "इक्यावन शक्तिपीठों में से एक — जहाँ देवी सती की कोहनी गिरी थी।",
    image: harsiddhi,
    history:
      "Harsiddhi was the kuldevi (family deity) of the great King Vikramaditya. Legend says the king offered his own head eleven times before the goddess; on the twelfth, she granted him eternal sovereignty. The temple was renovated by the Marathas in the 18th century, and its towering twin Deepstambhas (lamp pillars) are unique in all of India.",
    historyHi:
      "हरसिद्धि सम्राट विक्रमादित्य की कुलदेवी थीं। कथा है कि राजा ने देवी के समक्ष ग्यारह बार अपना शीश अर्पित किया; बारहवीं बार देवी ने उन्हें अमर कीर्ति का वरदान दिया। 18वीं शताब्दी में मराठाओं ने इस मंदिर का जीर्णोद्धार करवाया, और इसके दोनों ऊँचे दीपस्तम्भ सम्पूर्ण भारत में अद्वितीय हैं।",
    significance:
      "This is one of the most powerful Shakti Peethas of the country. Worship of Maa Harsiddhi is said to grant siddhi (spiritual accomplishment), success in undertakings, and removal of obstacles. The two enormous Deepmalas, lit during Navratri with 1,011 oil lamps, are an unforgettable sight.",
    significanceHi:
      "यह देश के सर्वाधिक शक्तिशाली शक्तिपीठों में से एक है। माँ हरसिद्धि की उपासना से सिद्धि, कार्यों में सफलता और विघ्न-निवारण होता है। नवरात्रि में 1011 दीपों से प्रज्ज्वलित दीपमालाएँ अविस्मरणीय दृश्य उत्पन्न करती हैं।",
    whyFamous: [
      "One of 51 sacred Shakti Peethas of Devi",
      "Kuldevi of King Vikramaditya",
      "Twin Deepstambhas lit with over a thousand diyas during Navratri",
      "Powerful for fulfilment of wishes and spiritual siddhi",
    ],
    whyFamousHi: [
      "देवी के 51 शक्तिपीठों में से एक",
      "सम्राट विक्रमादित्य की कुलदेवी",
      "नवरात्रि में हजारों दीपों से जगमगाते दो दीपस्तम्भ",
      "मनोकामना पूर्ति एवं सिद्धि प्राप्ति हेतु शक्तिशाली स्थान",
    ],
    timings: "5:00 AM – 10:00 PM",
    timingsHi: "प्रातः 5:00 – रात्रि 10:00",
  },
  
  {
    slug: "ram-ghat",
    name: "Ram Ghat",
    nameHi: "राम घाट",
    hindi: "राम घाट",
    category: "Ghat",
    categoryHi: "घाट",
    shortDescription: "The oldest and most sacred ghat on the Shipra river — site of the grand Simhastha Kumbh Mela.",
    shortDescriptionHi: "क्षिप्रा नदी का सर्वाधिक प्राचीन एवं पवित्र घाट — सिंहस्थ कुम्भ मेले का मुख्य स्थल।",
    image: ramghat,
    history:
      "Ram Ghat is believed to be the very spot where Lord Rama performed the last rites of his father King Dasharatha. Every twelve years, when Jupiter enters Leo, the Simhastha Kumbh Mela is held here — drawing tens of millions of pilgrims to bathe in the holy Shipra.",
    historyHi:
      "मान्यता है कि राम घाट वही स्थान है जहाँ भगवान श्रीराम ने अपने पिता राजा दशरथ का अंतिम संस्कार किया था। प्रत्येक बारह वर्षों में जब बृहस्पति सिंह राशि में प्रवेश करते हैं, यहाँ सिंहस्थ कुम्भ मेला आयोजित होता है — जिसमें करोड़ों श्रद्धालु क्षिप्रा में स्नान करते हैं।",
    significance:
      "A bath in the Shipra at Ram Ghat is said to wash away sins of many lifetimes. The evening Aarti, performed with massive lamps to the chants of Vedic mantras, is one of the most moving sights in all of India.",
    significanceHi:
      "राम घाट पर क्षिप्रा स्नान से अनेक जन्मों के पापों का नाश होता है। वैदिक मंत्रोच्चार के साथ विशाल दीपों से होने वाली सायं आरती सम्पूर्ण भारत के सर्वाधिक मनमोहक दृश्यों में से एक है।",
    whyFamous: [
      "Site of Simhastha (Ujjain Kumbh) Mela every 12 years",
      "Believed site of King Dasharatha's last rites by Lord Rama",
      "Spectacular evening Maha Aarti on the Shipra",
      "Pind Daan rituals for ancestors performed here",
    ],
    whyFamousHi: [
      "प्रत्येक 12 वर्ष में आयोजित सिंहस्थ कुम्भ का स्थल",
      "जहाँ श्रीराम ने राजा दशरथ का अंतिम संस्कार किया",
      "क्षिप्रा पर भव्य सायं महाआरती",
      "पितरों हेतु पिण्ड दान का प्रमुख स्थल",
    ],
    timings: "Open 24 hours. Evening Aarti: 7:00 PM",
    timingsHi: "24 घंटे खुला। सायं आरती: सायं 7:00",
    tips: ["Reach 30 minutes before the Aarti for a good seat", "Boating available during the day"],
    tipsHi: ["आरती से 30 मिनट पूर्व पहुँचें", "दिन में नौका विहार उपलब्ध"],
  },
  {
    slug: "sandipani-ashram",
    name: "Sandipani Ashram",
    nameHi: "सांदीपनि आश्रम",
    hindi: "सांदीपनि आश्रम",
    category: "Ashram",
    categoryHi: "आश्रम",
    shortDescription: "The gurukul where Lord Krishna, Balarama and Sudama studied 64 arts in 64 days.",
    shortDescriptionHi: "वह गुरुकुल जहाँ श्रीकृष्ण, बलराम एवं सुदामा ने 64 दिनों में 64 विद्याएँ सीखीं।",
    image: sandipani,
    history:
      "Three of the most important figures of the Mahabharata — Krishna, Balarama and Sudama — received their education at the ashram of Guru Sandipani in Ujjain. According to tradition, Krishna mastered all 64 vidyas (arts and sciences) in just 64 days here.",
    historyHi:
      "महाभारत के तीन प्रमुख पात्र — श्रीकृष्ण, बलराम एवं सुदामा — ने उज्जैन के गुरु सांदीपनि के आश्रम में शिक्षा प्राप्त की। परम्परा के अनुसार श्रीकृष्ण ने यहाँ मात्र 64 दिनों में 64 विद्याओं में निपुणता प्राप्त की।",
    significance:
      "A site of immense devotional and educational importance. The kund (sacred tank) where Krishna is said to have washed his slate is still preserved.",
    significanceHi:
      "भक्ति एवं शिक्षा की दृष्टि से अत्यंत महत्त्वपूर्ण स्थल। वह कुण्ड जहाँ श्रीकृष्ण अपनी पट्टी (स्लेट) धोते थे, आज भी संरक्षित है।",
    whyFamous: [
      "School of Lord Krishna and Sudama",
      "64 arts mastered in 64 days",
      "Beautiful murals depicting Krishna's life",
    ],
    whyFamousHi: [
      "भगवान श्रीकृष्ण एवं सुदामा का गुरुकुल",
      "64 दिनों में 64 विद्याओं में निपुणता",
      "श्रीकृष्ण लीला के सुन्दर भित्ति चित्र",
    ],
    timings: "6:00 AM – 8:00 PM",
    timingsHi: "प्रातः 6:00 – रात्रि 8:00",
  },
  {
    slug: "mangalnath-mandir",
    name: "Mangalnath Mandir",
    nameHi: "मंगलनाथ मंदिर",
    hindi: "मंगलनाथ मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "The birthplace of planet Mars (Mangal) — supreme temple for Mangal Dosh remedies.",
    shortDescriptionHi: "मंगल ग्रह की जन्मस्थली — मंगल दोष निवारण हेतु सर्वश्रेष्ठ मंदिर।",
    image: mangalnath,
    history:
      "According to the Matsya Purana, this is the birthplace of the planet Mars (Mangal Grah). The temple is also referenced in Indian astronomical texts — Ujjain has long been considered the navel of the earth and the meridian for Hindu astronomy.",
    historyHi:
      "मत्स्य पुराण के अनुसार यह स्थान मंगल ग्रह की जन्मभूमि है। प्राचीन भारतीय खगोल ग्रंथों में भी इस मंदिर का उल्लेख है — उज्जैन को सदा से पृथ्वी का नाभि-केन्द्र तथा हिन्दू ज्योतिष का मानक रेखांश माना जाता रहा है।",
    significance:
      "For anyone suffering from Mangal Dosh in their kundali — which delays marriage and creates marital discord — a Bhaat Pooja at Mangalnath is considered the most powerful remedy in all of India. Tuesdays draw enormous crowds.",
    significanceHi:
      "जिनकी कुण्डली में मंगल दोष है — जिससे विवाह में विलम्ब एवं वैवाहिक कलह होती है — उनके लिये मंगलनाथ की भात पूजा सम्पूर्ण भारत में सबसे प्रभावी उपाय मानी जाती है। मंगलवार को यहाँ अपार भीड़ रहती है।",
    whyFamous: [
      "Birthplace of Mangal (Mars) — only such temple in the world",
      "Most powerful Mangal Dosh Nivaran site",
      "Bhaat Pooja performed daily on Tuesdays",
    ],
    whyFamousHi: [
      "मंगल ग्रह की जन्मस्थली — विश्व का एकमात्र ऐसा मंदिर",
      "मंगल दोष निवारण हेतु सर्वश्रेष्ठ स्थान",
      "मंगलवार को विशेष भात पूजा",
    ],
    timings: "5:00 AM – 9:00 PM",
    timingsHi: "प्रातः 5:00 – रात्रि 9:00",
  },
  {
    slug: "gadkalika-mandir",
    name: "Gadkalika Mandir",
    nameHi: "गढ़कालिका मंदिर",
    hindi: "गढ़कालिका मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "Ancient temple of Goddess Kalika — worshipped by the great poet Kalidasa.",
    shortDescriptionHi: "देवी कालिका का प्राचीन मंदिर — महाकवि कालिदास की उपास्य देवी।",
    image: gadkalika,
    history:
      "Legend holds that the great Sanskrit poet Kalidasa was a simple, illiterate man until he received the blessing of Maa Gadkalika here — after which he composed the Meghdoot, Raghuvansham, and Abhijnanashakuntalam. The current temple was renovated by Emperor Harshavardhana in the 7th century.",
    historyHi:
      "कथा है कि महाकवि कालिदास एक सीधे-साधे, अनपढ़ व्यक्ति थे — जब तक माँ गढ़कालिका का आशीर्वाद प्राप्त न हुआ। तत्पश्चात् उन्होंने मेघदूत, रघुवंशम् एवं अभिज्ञानशाकुन्तलम् जैसी रचनाएँ कीं। वर्तमान मंदिर का जीर्णोद्धार 7वीं शताब्दी में सम्राट हर्षवर्धन ने कराया था।",
    significance:
      "Maa Gadkalika is worshipped for wisdom, knowledge and creative inspiration. Students and artists visit before exams and major performances.",
    significanceHi:
      "माँ गढ़कालिका की उपासना ज्ञान, विद्या और सृजनात्मक प्रेरणा के लिये की जाती है। विद्यार्थी एवं कलाकार परीक्षा अथवा प्रस्तुति से पूर्व यहाँ आशीर्वाद लेने आते हैं।",
    whyFamous: [
      "Believed source of Kalidasa's poetic genius",
      "Renovated by Emperor Harsha",
      "Powerful for blessings of knowledge and learning",
    ],
    whyFamousHi: [
      "कालिदास की काव्य-प्रतिभा का स्रोत",
      "सम्राट हर्ष द्वारा जीर्णोद्धार",
      "विद्या एवं ज्ञान की प्राप्ति हेतु शक्तिशाली",
    ],
    timings: "6:00 AM – 8:00 PM",
    timingsHi: "प्रातः 6:00 – रात्रि 8:00",
  },
  {
    slug: "bade-ganesh-mandir",
    name: "Bade Ganesh Mandir",
    nameHi: "बड़े गणेश मंदिर",
    hindi: "बड़े गणेश मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "Massive artistic Ganesh idol near Mahakaleshwar — beloved first stop of pilgrims and remover of all worries.",
    shortDescriptionHi: "महाकालेश्वर के निकट विशाल एवं कलात्मक गणेश प्रतिमा — प्रत्येक यात्रा का पहला पड़ाव और चिंताहरण।",
    image: badeGanesh,
    history:
      "Built in the early 20th century by Pandit Narayanji Vyas, the temple houses an enormous, exquisitely artistic Ganesh idol made of limestone, sand and bricks — adorned with the panchadhatu (five metals). The Riddhi-Siddhi forms beside Lord Ganesh make it a complete shrine of prosperity.",
    historyHi:
      "20वीं शताब्दी के आरम्भ में पंडित नारायणजी व्यास द्वारा निर्मित इस मंदिर में चूना, बालू एवं ईंटों से बनी अत्यंत कलात्मक विशाल गणेश प्रतिमा स्थापित है — जो पंचधातु से अलंकृत है। साथ में रिद्धि-सिद्धि भी विराजमान हैं।",
    significance:
      "Most pilgrims visit Bade Ganesh first before proceeding to Mahakaleshwar — invoking Ganesh, the remover of obstacles, before the principal darshan. Worshippers say no devotee leaves without their worries (chinta) being heard.",
    significanceHi:
      "अधिकांश तीर्थयात्री महाकालेश्वर दर्शन से पूर्व बड़े गणेश के दर्शन करते हैं — विघ्नहर्ता गणेश का स्मरण करके मुख्य दर्शन हेतु प्रस्थान करते हैं। मान्यता है कि कोई भी भक्त अपनी चिन्ता लेकर वापस नहीं जाता।",
    whyFamous: [
      "Among the largest Ganesh idols in India",
      "Adjacent to Mahakaleshwar — first darshan stop",
      "Houses an idol of Pancha-mukhi Hanuman as well",
      "Removes worries, debts and obstacles",
    ],
    whyFamousHi: [
      "भारत की सबसे बड़ी गणेश प्रतिमाओं में से एक",
      "महाकालेश्वर के समीप — प्रथम दर्शन स्थल",
      "पंचमुखी हनुमान की प्रतिमा भी विराजमान",
      "चिंता, ऋण एवं विघ्न का निवारण",
    ],
    timings: "5:00 AM – 10:00 PM",
    timingsHi: "प्रातः 5:00 – रात्रि 10:00",
  },
  {
    slug: "chintaman-ganesh-mandir",
    name: "Chintaman Ganesh Mandir",
    nameHi: "चिंतामण गणेश मंदिर",
    hindi: "चिंतामण गणेश मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "Ancient self-manifested Ganesh temple — 'Chintaman' meaning the remover of all worries and anxieties.",
    shortDescriptionHi: "प्राचीन स्वयंभू गणेश मंदिर — 'चिंतामण' अर्थात समस्त चिंताओं एवं व्यथाओं के हरणकर्ता।",
    image: chintamanGanesh,
    history:
      "Located on the banks of the Shipra about 6 km from Ujjain, the Chintaman Ganesh temple dates back to the Paramara era (11th century). The swayambhu (self-manifested) idol of Lord Ganesh is flanked by his consorts Riddhi and Siddhi. Lord Rama, Sita and Lakshmana are believed to have worshipped here during their vanvas.",
    historyHi:
      "उज्जैन से लगभग 6 किलोमीटर दूर क्षिप्रा तट पर स्थित चिंतामण गणेश मंदिर परमार काल (11वीं शताब्दी) का है। गर्भगृह में स्वयंभू गणेश प्रतिमा के साथ रिद्धि एवं सिद्धि भी विराजमान हैं। मान्यता है कि भगवान श्रीराम, सीता एवं लक्ष्मण ने वनवास के दौरान यहाँ पूजा अर्चना की थी।",
    significance:
      "Chintaman Ganesh is worshipped to free devotees from all kinds of worries — financial, marital, health, career and family. Wednesdays draw enormous crowds, and devotees tie sacred threads here that are untied once their wishes are fulfilled.",
    significanceHi:
      "चिंतामण गणेश की उपासना भक्तों को सभी प्रकार की चिंताओं — आर्थिक, वैवाहिक, स्वास्थ्य, करियर एवं पारिवारिक — से मुक्ति दिलाती है। बुधवार को यहाँ अपार भीड़ रहती है, और श्रद्धालु मनोकामना पूर्ण होने तक मंदिर में पवित्र धागा बाँधते हैं।",
    whyFamous: [
      "Swayambhu (self-manifested) Ganesh idol",
      "Worshipped by Lord Rama during vanvas",
      "Famous for removing chinta (worries) of all kinds",
      "Riddhi and Siddhi seated alongside Lord Ganesh",
    ],
    whyFamousHi: [
      "स्वयंभू गणेश प्रतिमा",
      "वनवास में भगवान श्रीराम द्वारा पूजित",
      "हर प्रकार की चिंता हरने हेतु प्रसिद्ध",
      "रिद्धि-सिद्धि सहित विराजमान गणेश",
    ],
    timings: "5:00 AM – 9:30 PM",
    timingsHi: "प्रातः 5:00 – रात्रि 9:30",
  },
  {
    slug: "bhartrihari-caves",
    name: "Bhartrihari Caves",
    nameHi: "भर्तृहरि गुफा",
    hindi: "भर्तृहरि गुफा",
    category: "Cave",
    categoryHi: "गुफा",
    shortDescription: "Meditation caves of King-turned-sage Bhartrihari — elder brother of King Vikramaditya.",
    shortDescriptionHi: "राजा से सन्यासी बने भर्तृहरि की साधना गुफाएँ — सम्राट विक्रमादित्य के अग्रज।",
    image: bhartrihari,
    history:
      "King Bhartrihari of Ujjain renounced his throne after a moment of profound disillusionment and retired to these caves to meditate. He composed the famed Sanskrit work Shringar Shataka, Niti Shataka and Vairagya Shataka — three hundred verses on love, ethics and renunciation.",
    historyHi:
      "उज्जैन के राजा भर्तृहरि ने एक गहन वैराग्य के क्षण में राज्य त्याग दिया और इन गुफाओं में आकर साधना की। उन्होंने प्रसिद्ध संस्कृत ग्रन्थ शृंगार शतक, नीति शतक तथा वैराग्य शतक की रचना की — प्रेम, नीति और वैराग्य पर तीन सौ श्लोक।",
    significance:
      "A site of deep tantric and yogic significance. The caves are still used by sadhus for meditation, and pilgrims visit to absorb the silent, austere energy of the place.",
    significanceHi:
      "तांत्रिक एवं योगिक दृष्टि से अत्यंत महत्त्वपूर्ण स्थल। आज भी साधु यहाँ ध्यान करते हैं, और तीर्थयात्री इस स्थान की मौन, तपस्वी ऊर्जा का अनुभव करने आते हैं।",
    whyFamous: [
      "Meditation site of Sage Bhartrihari",
      "Setting for the writing of the Shataka Trayam",
      "Active sadhana site for yogis even today",
    ],
    whyFamousHi: [
      "ऋषि भर्तृहरि की साधना स्थली",
      "शतक त्रयम् की रचना भूमि",
      "आज भी योगियों की सक्रिय साधना स्थली",
    ],
    timings: "8:00 AM – 6:00 PM",
    timingsHi: "प्रातः 8:00 – सायं 6:00",
  },
  
 
  {
    slug: "siddhavat",
    name: "Siddhavat",
    nameHi: "सिद्धवट",
    hindi: "सिद्धवट",
    category: "Heritage",
    categoryHi: "धरोहर",
    shortDescription: "Sacred immortal banyan tree on the Shipra — supreme site for Pind Daan and ancestral rituals.",
    shortDescriptionHi: "क्षिप्रा तट पर अमर वट वृक्ष — पिण्ड दान एवं पितृ कर्म हेतु सर्वोच्च स्थल।",
    image: siddhavat,
    history:
      "Siddhavat is one of the four sacred Vats (banyan trees) of India — alongside Akshayavat at Prayag, Vanshivat at Vrindavan, and Vatavriksha at Gaya. Goddess Parvati herself is said to have planted this tree.",
    historyHi:
      "सिद्धवट भारत के चार पवित्र वट वृक्षों में से एक है — प्रयाग के अक्षयवट, वृन्दावन के वंशीवट और गया के वटवृक्ष के साथ। मान्यता है कि स्वयं देवी पार्वती ने इस वृक्ष को रोपा था।",
    significance:
      "Performing Pind Daan and Tarpan for ancestors at Siddhavat is believed to liberate the souls of forefathers and bring lasting peace to the family.",
    significanceHi:
      "सिद्धवट पर पितरों के लिये पिण्ड दान एवं तर्पण से पूर्वजों की आत्मा को मुक्ति मिलती है और परिवार में स्थायी शान्ति आती है।",
    whyFamous: [
      "One of four sacred Vats of India",
      "Believed planted by Goddess Parvati",
      "Most potent site for Pind Daan in central India",
    ],
    whyFamousHi: [
      "भारत के चार पवित्र वट वृक्षों में से एक",
      "स्वयं देवी पार्वती द्वारा रोपित",
      "मध्य भारत में पिण्ड दान का सर्वाधिक प्रभावी स्थान",
    ],
    timings: "6:00 AM – 8:00 PM",
    timingsHi: "प्रातः 6:00 – रात्रि 8:00",
  },
  
  {
    slug: "kaliyadeh-palace",
    name: "Kaliyadeh Palace",
    nameHi: "कालियादेह महल",
    hindi: "कालियादेह महल",
    category: "Heritage",
    categoryHi: "धरोहर",
    shortDescription: "16th-century Persian-style palace on a Shipra island — once visited by Akbar and Jahangir.",
    shortDescriptionHi: "क्षिप्रा द्वीप पर 16वीं शताब्दी का फारसी शैली का महल — अकबर एवं जहाँगीर द्वारा भ्रमण किया गया।",
    image: kaliyadeh,
    history:
      "Built in 1458 by Mahmud Khilji on an island formed by the meandering Shipra, the palace blends Persian and Hindu architecture. Mughal emperors Akbar and Jahangir are recorded as having visited.",
    historyHi:
      "क्षिप्रा के बीच एक प्राकृतिक द्वीप पर 1458 में महमूद खिलजी द्वारा निर्मित यह महल फारसी एवं हिन्दू स्थापत्य का अद्भुत संगम है। मुगल सम्राट अकबर एवं जहाँगीर के यहाँ आगमन का अभिलेख प्राप्त है।",
    significance:
      "A serene heritage spot — its central dome, water channels and surrounding kunds make it one of the most photographed monuments of Ujjain.",
    significanceHi:
      "एक शान्त धरोहर स्थल — इसका केन्द्रीय गुम्बद, जल-धाराएँ एवं चारों ओर के कुण्ड इसे उज्जैन के सर्वाधिक फोटो खिंचवाये जाने वाले स्मारकों में से एक बनाते हैं।",
    whyFamous: [
      "Persian-style architecture from 1458 CE",
      "Set on a natural island in the Shipra",
      "Visited by Mughal emperors Akbar and Jahangir",
    ],
    whyFamousHi: [
      "1458 ईस्वी की फारसी शैली का स्थापत्य",
      "क्षिप्रा के प्राकृतिक द्वीप पर स्थित",
      "मुगल सम्राट अकबर एवं जहाँगीर का भ्रमण-स्थल",
    ],
    timings: "8:00 AM – 6:00 PM",
    timingsHi: "प्रातः 8:00 – सायं 6:00",
  },

    // ====================== नई जगहें ======================
  {
    slug: "banglamukhi-dham",
    name: "Banglamukhi Dham",
    nameHi: "बगुलामुखी धाम",
    hindi: "बगुलामुखी धाम",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "One of the most powerful Shakti Peeths in Ujjain dedicated to Goddess Bagulamukhi, known for victory over enemies and tantric sadhana.",
    shortDescriptionHi: "उज्जैन की शक्तिशाली शक्ति पीठों में से एक, जहां मां बगुलामुखी की उपासना शत्रु विजय और तांत्रिक साधना के लिए प्रसिद्ध है।",
    image: banglamukhiDham,   // ← आप यहाँ import करके नाम बदल देना
    history: "Bagulamukhi Dham is one of the prominent temples in Ujjain where devotees come for protection from enemies, victory in legal matters and removal of black magic.",
    historyHi: "बगुलामुखी धाम उज्जैन में स्थित एक प्रमुख मंदिर है। यहां भक्त शत्रु से रक्षा, मुकदमे में विजय और काला जादू निवारण के लिए आते हैं।",
    significance: "Goddess Bagulamukhi is the 5th Mahavidya who has the power to stun and defeat enemies.",
    significanceHi: "मां बगुलामुखी पांचवीं महाविद्या हैं जिनमें शत्रुओं को स्तंभित करने की शक्ति है।",
    whyFamous: [
      "Powerful tantric pooja for victory in court cases",
      "Protection from enemies and black magic",
      "Famous for Bagulamukhi Anushthan"
    ],
    whyFamousHi: [
      "मुकदमों में विजय के लिए तांत्रिक पूजा",
      "शत्रु और काले जादू से सुरक्षा",
      "बगुलामुखी अनुष्ठान के लिए प्रसिद्ध"
    ],
    timings: "Open from 6:00 AM to 9:00 PM",
    timingsHi: "प्रातः 6:00 बजे से रात्रि 9:00 बजे तक खुला रहता है",
    tips: ["Take sankalp before performing any anushthan", "Wear yellow clothes on Tuesday"],
    tipsHi: ["कोई अनुष्ठान करने से पहले संकल्प लें", "मंगलवार को पीले वस्त्र पहनें"],
  },
  {
    slug: "ashtavinayak-mandir",
    name: "Ashtavinayak Mandir",
    nameHi: "अष्टविनायक मंदिर",
    hindi: "अष्टविनायक मंदिर",
    category: "Temple",
    categoryHi: "मंदिर",
    shortDescription: "Rare temple in Ujjain housing all eight forms of Lord Ganesha at one place.",
    shortDescriptionHi: "उज्जैन में स्थित दुर्लभ मंदिर जहां भगवान गणेश के सभी आठ रूप एक ही स्थान पर विराजमान हैं।",
    image: ashtavinayak,     // ← आप import करके नाम बदलना
    history: "This unique temple brings together the eight manifestations of Ganesha, making it a special pilgrimage site for Ganesh devotees.",
    historyHi: "यह अनोखा मंदिर गणेश के आठ रूपों को एक स्थान पर लाता है, जो गणेश भक्तों के लिए विशेष तीर्थस्थल है।",
    significance: "Rare temple where all Ashtavinayak forms are present together.",
    significanceHi: "दुर्लभ मंदिर जहां अष्टविनायक के सभी रूप एक साथ विराजमान हैं।",
    whyFamous: [
      "All 8 forms of Ganesha in one temple",
      "Ideal place for Ganesh Puja and Sankat Nashan",
      "Peaceful and spiritually powerful"
    ],
    whyFamousHi: [
      "एक ही मंदिर में गणेश के सभी 8 रूप",
      "गणेश पूजा और संकट नाशन के लिए उत्तम स्थान",
      "शांत और आध्यात्मिक रूप से शक्तिशाली"
    ],
    timings: "6:00 AM to 9:00 PM",
    timingsHi: "प्रातः 6:00 से रात्रि 9:00 बजे तक",
    tips: ["Offer modak or laddu to Lord Ganesha", "Perform Sankat Nashan Ganesh Stotra"],
    tipsHi: ["गणेश जी को मोदक या लड्डू चढ़ाएं", "संकट नाशन गणेश स्तोत्र का पाठ करें"],
  },
  
];

export const getPlace = (slug: string) => places.find((p) => p.slug === slug);
