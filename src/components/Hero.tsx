import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import DivyaTour from "@/assets/logo.png";
import mahakaleshwar from "@/assets/rajamahakal.jpeg";
import Poojas from "@/assets/baglamukhiAnusthan.webp";
import Vehicles from "@/assets/Car.png";
import hotel from "@/assets/hotel2.png";
import Tour from "@/assets/Omkareshver.webp";
import { useLang } from "@/contexts/LanguageContext";

const slides = [
  { image: DivyaTour, label: "Divya Tour Ujjain" },
  { image: mahakaleshwar, label: "Temples" },
  { image: Poojas, label: "Poojas" },
  { image: Vehicles, label: "Vehicles" },
  { image: hotel, label: "Stay in Ujjain" },
  { image: Tour, label: "Tour & Travels" },
];

export const Hero = () => {
  const { lang } = useLang();
  const isHi = lang === "hi";
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative px-6 py-16 md:py-24 lg:px-20 flex flex-col items-center overflow-hidden bg-cream">
      <div className="absolute inset-0 pattern-stripes" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl w-full items-center relative z-10">

        {/* Left Side - Content */}
        <div className="flex flex-col gap-8 text-center lg:text-left order-2 lg:order-1 animate-fade-up">
          <div className="space-y-4">
            {isHi ? (
              <>
                <h1 className="font-hindi text-6xl md:text-7xl lg:text-8xl text-maroon leading-none font-bold tracking-tight">
                  जय श्री महाकाल
                </h1>
                <div className="h-px w-28 bg-secondary mx-auto lg:mx-0" />
                <h2 className="font-hindi text-2xl md:text-3xl lg:text-4xl text-maroon leading-snug">
                  देवभूमि उज्जैन में अपनी आत्मा को जागृत कीजिए
                </h2>
              </>
            ) : (
              <>
                <h2 className="font-hindi text-6xl md:text-7xl lg:text-8xl text-maroon leading-none font-bold tracking-tight">
                  जय श्री महाकाल
                </h2>
                <div className="h-px w-28 bg-secondary mx-auto lg:mx-0" />
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-maroon uppercase tracking-tight leading-[1.1]">
                  Awaken Your Spirit in the City of Gods
                </h1>
              </>
            )}
          </div>

          <p className={`text-base md:text-lg text-maroon/80 max-w-[45ch] leading-relaxed font-medium mx-auto lg:mx-0 ${isHi ? "font-hindi text-lg md:text-xl" : ""}`}>
            {isHi
              ? "उज्जैन की दिव्य और आध्यात्मिक यात्रा में आपका स्वागत है। महाकाल की पावन नगरी के प्रसिद्ध मंदिरों, पवित्र घाटों और उज्जैन के आसपास स्थित दर्शनीय स्थलों का अनुभव करें। विशेष पूजाओं में सम्मिलित हों, भक्ति और शांति से भरे वातावरण को महसूस करें, और उज्जैन की सांस्कृतिक विरासत से जुड़े |"
              : "Ujjain welcomes you to a divine and spiritual journey. Explore the famous temples, sacred ghats, and nearby attractions surrounding the holy city of Mahakal. Participate in special poojas, experience an atmosphere filled with devotion and peace, and connect with the rich cultural heritage of Ujjain."}
          </p>

          <div className="flex flex-wrap gap-5 justify-center lg:justify-start pt-2">
            <Link to="/poojas" className="btn-saffron">
              {isHi ? "पूजा बुक करें" : "Book Pooja Now"}
            </Link>
            <Link to="/contact" className="btn-outline-maroon">
              {isHi ? "दिव्य टूर प्लान करें" : "Plan Your Divya-Tour"}
            </Link>
          </div>
        </div>

        {/* Right Side - Carousel */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[580px] md:max-w-[680px] lg:max-w-[760px]">

            <div className="relative">
              {/* Carousel with border directly on it — no extra inset layers */}
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden w-full aspect-[4/3] border-[3px] border-gold shadow-2xl">
                {slides.map((slide, i) => (
                  <img
                    key={i}
                    src={slide.image}
                    alt={slide.label}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      i === current ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}

                {/* Left Arrow */}
                <button
                  onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-maroon/70 hover:bg-maroon border border-gold text-gold w-10 h-10 rounded-full flex items-center justify-center text-2xl transition-all"
                >
                  ‹
                </button>

                {/* Right Arrow */}
                <button
                  onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-maroon/70 hover:bg-maroon border border-gold text-gold w-10 h-10 rounded-full flex items-center justify-center text-2xl transition-all"
                >
                  ›
                </button>

                {/* Label inside image bottom */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-maroon/90 border border-gold text-gold px-6 py-2.5 uppercase tracking-[0.15em] text-xs font-bold shadow-xl z-30 flex items-center gap-2 rounded-full whitespace-nowrap">
                  <span>◈</span>
                  {slides[current].label}
                  <span>◈</span>
                </div>
              </div>

              {/* Dots below */}
              <div className="flex gap-2 justify-center mt-4">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? "bg-maroon w-6 h-2.5"
                        : "bg-maroon/30 w-2.5 h-2.5"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};