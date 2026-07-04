import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { MapPin, Phone, Mail } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";
import { useT } from "@/contexts/LanguageContext";

export const Footer = () => {
  const t = useT();

  return (
    <footer className="bg-maroon text-cream/80 border-t-4 border-gold mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* Logo + Description + Language Toggle */}
        <div className="md:col-span-1 space-y-4">
          <Logo variant="light" />
          <p className="text-sm leading-relaxed text-cream/70">
            {t(
              "Your trusted partner for a soulful pilgrimage to the eternal city of Ujjain — temples, poojas, transport and stay, all in one place.",
              "उज्जैन की पवित्र यात्रा के लिए आपका विश्वसनीय साथी — मंदिर, पूजा, वाहन और आवास, सब एक जगह।"
            )}
          </p>
          {/* ✅ Language toggle in footer */}
          <div className="pt-1">
            <LanguageToggle variant="light" />
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-5">
            {t("Explore", "अन्वेषण करें")}
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/places" className="hover:text-gold transition-colors">
                {t("Places to Visit", "दर्शनीय स्थल")}
              </Link>
            </li>
            <li>
              <Link to="/poojas" className="hover:text-gold transition-colors">
                {t("Poojas & Rituals", "पूजा एवं अनुष्ठान")}
              </Link>
            </li>
            <li>
              <Link to="/nearby" className="hover:text-gold transition-colors">
                {t("Nearby Yatras", "निकटवर्ती यात्राएं")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-5">
            {t("Services", "सेवाएं")}
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/vehicles" className="hover:text-gold transition-colors">
                {t("Vehicle Booking", "वाहन बुकिंग")}
              </Link>
            </li>
            <li>
              <Link to="/hotels" className="hover:text-gold transition-colors">
                {t("Hotel Stay", "होटल आवास")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold transition-colors">
                {t("Contact / Enquiry", "संपर्क / जानकारी")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-5">
            {t("Contact", "संपर्क")}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin size={17} className="text-gold mt-0.5 shrink-0" />
              {t("Ujjain, Madhya Pradesh, India", "उज्जैन, मध्य प्रदेश, भारत")}
            </li>
            <li className="flex gap-2">
              <Phone size={17} className="text-gold mt-0.5 shrink-0" />
              +91 6263636286
            </li>
            <li className="flex gap-2">
              <Mail size={17} className="text-gold mt-0.5 shrink-0" />
              info.divyatour@gmail.com
            </li>
          </ul>
        </div>
      </div>

<div className="border-t border-gold/20 py-5 text-center text-xs tracking-[0.2em] text-cream/50">
        @ Divya-Tour · By Globalytics Digital Pvt. limited
      </div>
    </footer>
  );
};