import Hotel1 from "@/assets/Hotel1.png";
import Hotel2 from "@/assets/hotel2.png";
import Hotel3 from "@/assets/hotel3.png";
import Hotel5 from "@/assets/hotel5.png";
import Hotel4 from "@/assets/hotel4.png";
import Hotel6 from "@/assets/hotel6.png";

export type Hotel = {
  id: string;
  roomType: string;
  roomTypeHi: string;
  description: string;
  descriptionHi: string;
  ac: boolean;
  bestFor: string;
  bestForHi: string;
  amenities: string[];
  image: string;
};

export const hotels: Hotel[] = [
  {
    id: "dormitory",
    roomType: "Pilgrim Dormitory",
    roomTypeHi: "तीर्थयात्री छात्रावास",
    description: "Clean shared accommodation for budget-conscious yatris travelling in groups.",
    descriptionHi: "बजट यात्रियों के लिए स्वच्छ साझा आवास।",
    ac: false,
    bestFor: "Solo pilgrims, large groups, short overnight stays",
    bestForHi: "अकेले यात्री, बड़े समूह, छोटी रात्रि विश्राम",
    amenities: ["Shared bath", "Locker", "Hot water", "Near Mahakal"],
    image: Hotel1,
  },
  {
    id: "standard",
    roomType: "Standard Room",
    roomTypeHi: "स्टैंडर्ड कमरा",
    description: "Comfortable, well-kept rooms with all basic amenities for a peaceful stay.",
    descriptionHi: "शांतिपूर्ण प्रवास के लिए सभी बुनियादी सुविधाओं के साथ आरामदायक कमरे।",
    ac: true,
    bestFor: "Couples and small families on a budget",
    bestForHi: "बजट में जोड़े और छोटे परिवार",
    amenities: ["AC", "TV", "Hot water", "Wi-Fi", "Daily housekeeping"],
    image: Hotel2,
  },
  {
    id: "deluxe",
    roomType: "Deluxe Room",
    roomTypeHi: "डीलक्स कमरा",
    description: "Spacious, modern rooms with premium furnishings and a refined experience.",
    descriptionHi: "प्रीमियम साज-सज्जा के साथ विशाल, आधुनिक कमरे।",
    ac: true,
    bestFor: "Families seeking comfort and proximity to temples",
    bestForHi: "मंदिरों के निकट आराम चाहने वाले परिवार",
    amenities: ["AC", "Premium bedding", "LCD TV", "Wi-Fi", "Tea/coffee maker", "Room service"],
    image: Hotel3,
  },
  {
    id: "suite",
    roomType: "Executive Suite",
    roomTypeHi: "एग्जीक्यूटिव सुइट",
    description: "Luxurious suite with a separate living area, perfect for an unforgettable stay in Ujjain.",
    descriptionHi: "अलग बैठक क्षेत्र के साथ शानदार सुइट — उज्जैन में अविस्मरणीय प्रवास।",
    ac: true,
    bestFor: "Premium travellers and special occasions",
    bestForHi: "प्रीमियम यात्री और विशेष अवसर",
    amenities: ["AC", "King bed", "Living room", "Mini-fridge", "Bathtub", "Wi-Fi", "Complimentary breakfast"],
    image: Hotel5,
  },
  {
    id: "family",
    roomType: "Family Suite",
    roomTypeHi: "फैमिली सुइट",
    description: "Two-bedroom suite designed for joint families travelling together.",
    descriptionHi: "संयुक्त परिवारों के लिए दो बेडरूम का सुइट।",
    ac: true,
    bestFor: "Joint families, multi-generational pilgrims",
    bestForHi: "संयुक्त परिवार, बहु-पीढ़ी के तीर्थयात्री",
    amenities: ["2 bedrooms", "AC", "Sitting area", "Wi-Fi", "Kid-friendly", "Breakfast included"],
    image: Hotel4,
  },
  {
    id: "near-temple",
    roomType: "Near-Temple Premium",
    roomTypeHi: "मंदिर के निकट प्रीमियम",
    description: "Walking distance from Mahakaleshwar — wake up to the sound of temple bells.",
    descriptionHi: "महाकालेश्वर से पैदल दूरी — मंदिर की घंटियों की आवाज़ के साथ जागें।",
    ac: true,
    bestFor: "Devotees attending Bhasma Aarti at 4:00 AM",
    bestForHi: "भस्म आरती में आने वाले भक्त",
    amenities: ["AC", "5-min walk to Mahakal", "Early breakfast", "Aarti booking help", "Wi-Fi"],
    image: Hotel6,
  },
];