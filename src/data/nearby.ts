import omkareshwarImg from "@/assets/Omkareshver.webp";
import baglamukhiImg from "@/assets/Baglamukhi.png";
import maheshwarImg from "@/assets/Maheshver.webp";
import manduImg from "@/assets/Mandu.png";
import bhopalImg from "@/assets/SanchiBhopal.webp";
import bhojpurTempleImg from "@/assets/BhojpurTemple.webp";

export type NearbyPlace = {
  id: string;
  name: string;
  hindi?: string;
  distance: string;
  significance: string;
  significanceHi?: string;
  description: string;
  descriptionHi: string;
  image: string;
};

export const nearbyPlaces: NearbyPlace[] = [
  {
    id: "omkareshwar",
    name: "Omkareshwar Jyotirlinga",
    hindi: "ओंकारेश्वर ज्योतिर्लिंग",
    distance: "~130 km",
    significance: "Jyotirlinga — Om-shaped island on Narmada",
    significanceHi: "ज्योतिर्लिंग — नर्मदा पर ओम आकार का द्वीप",
    description: "One of the twelve sacred Jyotirlingas of Lord Shiva, set on a beautiful Om-shaped island in the Narmada river. A natural and divine complement to Mahakaleshwar darshan — most pilgrims visit both together.",
    descriptionHi: "नर्मदा नदी में ओम आकार के सुंदर द्वीप पर स्थित भगवान शिव के बारह पवित्र ज्योतिर्लिंगों में से एक। महाकालेश्वर दर्शन का स्वाभाविक और दिव्य पूरक — अधिकांश तीर्थयात्री दोनों को एक साथ देखते हैं।",
    image: omkareshwarImg,
  },
  {
    id: "baglamukhi-nalkheda",
    name: "Baglamukhi Mata Mandir, Nalkheda",
    hindi: "बगलामुखी माता मंदिर, नलखेड़ा",
    distance: "~90 km",
    significance: "Tantric Shakti Peeth — Agar Malwa district",
    significanceHi: "तांत्रिक शक्तिपीठ — आगर मालवा जिला",
    description: "Nalkheda mein Lakhundar nadi ke kinare sthit yeh prachin Baglamukhi Mata Mandir, Ujjain se sirf 90 km door hai. Bharat ke teen pramukh Baglamukhi mandiron mein se ek.",
    descriptionHi: "नलखेड़ा में लखुंदर नदी के किनारे स्थित यह प्राचीन बगलामुखी माता मंदिर उज्जैन से मात्र 90 किमी दूर है। भारत के तीन प्रमुख बगलामुखी मंदिरों में से एक — शत्रु विजय और सफलता के लिए प्रसिद्ध।",
    image: baglamukhiImg,
  },
  {
    id: "maheshwar",
    name: "Maheshwar — Ahilya Fort & Ghats",
    hindi: "महेश्वर",
    distance: "~160 km",
    significance: "Narmada ghats, Holkar heritage & weaving",
    significanceHi: "नर्मदा घाट, होल्कर विरासत और बुनाई",
    description: "The capital of Devi Ahilyabai Holkar — its riverside fort, ancient ghats and the world-famous Maheshwari handloom weaves make it one of the most beautiful spiritual towns of central India.",
    descriptionHi: "देवी अहिल्याबाई होल्कर की राजधानी — नदी के किनारे का किला, प्राचीन घाट और विश्व प्रसिद्ध महेश्वरी हथकरघा इसे मध्य भारत के सबसे सुंदर आध्यात्मिक नगरों में से एक बनाते हैं।",
    image: maheshwarImg,
  },
  {
    id: "mandu",
    name: "Mandu — Mandavgarh Fort City",
    hindi: "मांडू",
    distance: "~150 km",
    significance: "Medieval fortified city — Jahaz Mahal, Roopmati",
    significanceHi: "मध्यकालीन किला नगर — जहाज महल, रूपमती",
    description: "A breathtaking medieval city of palaces, mosques and Afghan-Indian architecture perched on a plateau. The iconic Jahaz Mahal, Roopmati Pavilion and the eternal love story of Baz Bahadur are unmissable.",
    descriptionHi: "एक पठार पर बसा मध्यकालीन महलों और मस्जिदों का शहर। जहाज महल, रूपमती मंडप और बाज बहादुर की अमर प्रेम कहानी अविस्मरणीय है।",
    image: manduImg,
  },
  {
    id: "bhopal-sanchi",
    name: "Bhopal & Sanchi Stupa",
    hindi: "भोपाल — सांची स्तूप",
    distance: "~185 km",
    significance: "UNESCO World Heritage — ancient Buddhist monument",
    significanceHi: "UNESCO विश्व धरोहर — प्राचीन बौद्ध स्मारक",
    description: "Sanchi Stupa, built by Emperor Ashoka in the 3rd century BCE, is one of India's greatest Buddhist monuments and a UNESCO World Heritage Site.",
    descriptionHi: "सम्राट अशोक द्वारा तीसरी शताब्दी ईसा पूर्व में निर्मित सांची स्तूप — UNESCO विश्व धरोहर। भोपाल की सुंदर झीलें, बिरला मंदिर और भोजपुर मंदिर के साथ एक समृद्ध सप्ताहांत यात्रा।",
    image: bhopalImg,
  },
  {
    id: "bhojpur-temple",
    name: "Bhojpur Shiva Temple",
    hindi: "भोजपुर शिव मंदिर",
    distance: "~190 km",
    significance: "Ancient unfinished Shiva temple — massive Shivling",
    significanceHi: "प्राचीन अधूरा शिव मंदिर — विशाल शिवलिंग",
    description: "Bhojpur Temple, dedicated to Lord Shiva, is famous for its gigantic monolithic Shivling — one of the largest in India. Built by Raja Bhoj in the 11th century.",
    descriptionHi: "राजा भोज द्वारा 11वीं सदी में निर्मित — भारत के सबसे बड़े एकाश्म शिवलिंग के लिए प्रसिद्ध। भोपाल के पास स्थित भव्य शिव मंदिर।",
    image: bhojpurTempleImg,
  },
];