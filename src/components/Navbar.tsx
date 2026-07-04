import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { useT } from "@/contexts/LanguageContext";

const useLinks = () => {
  const t = useT();
  return [
    { to: "/", label: t("Home", "मुख्य") },
    { to: "/places", label: t("Places", "स्थल") },
    { to: "/poojas", label: t("Poojas", "पूजा") },
    { to: "/vehicles", label: t("Vehicles", "वाहन") },
    { to: "/hotels", label: t("Hotels", "आवास") },
    { to: "/nearby", label: t("Nearby", "निकटवर्ती") },
    { to: "/contact", label: t("Contact", "संपर्क") },
  ];
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = useLinks();

  return (
    <nav className="sticky top-0 z-50 bg-maroon border-b-4 border-gold shadow-[0_8px_24px_hsl(var(--maroon-dark)/0.5)]">
      <div className="flex items-center gap-5 px-3 md:px-7 py-4 md:py-6">

        {/* Logo */}
        <div className="flex-shrink-0 scale-[1.6] md:scale-[1.85] origin-left">
          <div className="rounded-xl overflow-hidden shadow-lg p-0.5 bg-white/10">
            <Logo variant="light" />
          </div>
        </div>

        {/* Desktop Menu */}
<div className="hidden lg:flex flex-1 items-center justify-end pr-16 xl:pr-24 flex-wrap gap-x-5 text-[15px] tracking-[0.22em] uppercase font-bold text-cream/95">          {links.map((l, i) => (
            <div key={l.to} className="flex items-center gap-4">
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `hover:text-gold transition-colors ${isActive ? "text-gold" : ""}`
                }
              >
                {l.label}
              </NavLink>
              {i < links.length - 1 && <span className="text-gold/30">◈</span>}
            </div>
          ))}
        </div>

        {/* Language Toggle + Mobile Button */}
        <div className="flex items-center gap-3 ml-auto">
          <LanguageToggle variant="light" className="scale-105" />

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gold"
          >
            {open ? <X size={40} /> : <Menu size={40} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-maroon-dark border-t border-gold/20 py-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className="block px-6 py-3.5 text-base border-b border-gold/10 text-cream hover:text-gold"
            >
              {l.label}
            </NavLink>
          ))}
          <div className="px-6 py-4">
            <LanguageToggle variant="light" />
          </div>
        </div>
      )}
    </nav>
  );
};