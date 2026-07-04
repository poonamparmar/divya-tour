import { useLang } from "@/contexts/LanguageContext";

interface Props {
  variant?: "light" | "dark";
  className?: string;
}

export const LanguageToggle = ({
  variant = "dark",
  className = "",
}: Props) => {
  const { lang, setLang } = useLang();

  const activeStyle =
    variant === "light"
      ? "bg-gold text-maroon"
      : "bg-maroon text-cream";

  const inactiveStyle =
    variant === "light"
      ? "text-gold hover:bg-gold/10"
      : "text-maroon hover:bg-maroon/10";

  return (
    <div
      className={`
        inline-flex overflow-hidden
        border rounded-md
        ${
          variant === "light"
            ? "border-gold"
            : "border-maroon"
        }
        ${className}
      `}
    >
      {/* English */}
      <button
        onClick={() => setLang("en")}
        className={`
          w-10 h-9 text-sm font-bold
          transition-all duration-200
          flex items-center justify-center
          ${
            lang === "en"
              ? activeStyle
              : inactiveStyle
          }
        `}
      >
        EN
      </button>

      {/* Hindi */}
      <button
        onClick={() => setLang("hi")}
        className={`
          w-10 h-9 text-sm font-bold
          transition-all duration-200
          flex items-center justify-center
          ${
            lang === "hi"
              ? activeStyle
              : inactiveStyle
          }
        `}
      >
        हिं
      </button>
    </div>
  );
};