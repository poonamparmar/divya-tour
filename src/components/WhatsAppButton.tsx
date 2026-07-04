import { MessageCircle } from "lucide-react";

export const WhatsAppButton = () => (
  <a
   href="https://wa.me/916263636286?text=Jai%20Shri%20Mahakal!%20I'd%20like%20to%20enquire%20about%20Divya%20Tour."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
    style={{
      animation: "whatsappBounce 1.5s ease-in-out infinite",
    }}
  >
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
      alt="WhatsApp"
      width={60}
      height={60}
      style={{ borderRadius: "15px" }}
    />
    <style>{`
      @keyframes whatsappBounce {
        0%   { transform: scale(1); }
        25%  { transform: scale(1.18); }
        50%  { transform: scale(1); }
        75%  { transform: scale(1.18); }
        100% { transform: scale(1); }
      }
    `}</style>
  </a>
);
