import auraCar from "@/assets/Aura-car.png";
import sedanCar from "@/assets/sendancar.png";
import innovaCrysta from "@/assets/innova-crysta.png";
import suvCar from "@/assets/Suv.png";
import minibus from "@/assets/Minibus.png";
import luxuryTempo from "@/assets/Luxury_Tempo.png";

export type Vehicle = {
  id: string;
  type: string;
  example: string;
  capacity: string;
  ac: boolean;
  bestFor: string;
  bestForHi: string;
  features: string[];
  image: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "sedan",
    type: "Sedan Car",
    example: "Hyundai Aura / Swift Dzire",
    capacity: "4 seater",
    ac: true,
    bestFor: "Couples, small families, quick city darshan",
    bestForHi: "जोड़े, छोटे परिवार, शहर दर्शन",
    features: ["Air-conditioned", "Comfortable seating", "Experienced local driver", "Music system"],
    image: auraCar,
  },
  {
    id: "premium-sedan",
    type: "Premium Sedan",
    example: "Honda City / Audi A4",
    capacity: "4 seater",
    ac: true,
    bestFor: "Small families, 4-5 seater, AC facilites",
    bestForHi: "छोटे परिवार, 4-5 सीट, AC सुविधा",
    features: ["Luxury interiors", "Premium AC", "Professional driver", "Extra legroom"],
    image: sedanCar,
  },
  {
    id: "suv",
    type: "SUV",
    example: "Toyota Fortuner / Innova Crysta",
    capacity: "6–7 seater",
    ac: true,
    bestFor: "Families and small groups, day trips to nearby pilgrim sites",
    bestForHi: "परिवार और छोटे समूह, पास के तीर्थ स्थलों की यात्रा",
    features: ["Spacious cabin", "Push-back seats", "Premium AC", "Ample luggage space"],
    image: innovaCrysta,
  },
  {
    id: "luxury-suv",
    type: "Luxury SUV",
    example: "Toyota Land Cruiser / Fortuner",
    capacity: "7 seater",
    ac: true,
    bestFor: "Premium group travel, long route pilgrimages",
    bestForHi: "प्रीमियम समूह यात्रा, लंबे मार्ग की तीर्थयात्रा",
    features: ["Premium interiors", "4WD capability", "Advanced safety", "Maximum comfort"],
    image: suvCar,
  },
  {
    id: "tempo-traveller",
    type: "Tempo Traveller / Mini Bus",
    example: "Force Traveller",
    capacity: "12–17 seater",
    ac: true,
    bestFor: "Group pilgrimages and joint families",
    bestForHi: "समूह तीर्थयात्रा और संयुक्त परिवार",
    features: ["Bus-like comfort", "AC throughout", "Large luggage space", "Group entry coordination"],
    image: minibus,
  },
  {
    id: "luxury-tempo",
    type: "Luxury Tempo Traveller",
    example: "Force Urbania",
    capacity: "12–14 seater",
    ac: true,
    bestFor: "Premium group travel for long routes — Omkareshwar, Maheshwar",
    bestForHi: "लंबे मार्गों के लिए प्रीमियम समूह यात्रा — ओंकारेश्वर, महेश्वर",
    features: ["Push-back recliner seats", "LED TV", "USB charging at every seat", "Curtains and ambient lighting"],
    image: luxuryTempo,
  },
];