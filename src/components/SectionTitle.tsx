import { useLang } from "@/contexts/LanguageContext";

export const SectionTitle = ({
  hindi,
  title,
  subtitle,
  subtitleHi,
  align = "center",
}: {
  hindi?: string;
  title: string;
  subtitle?: string;
  subtitleHi?: string;
  align?: "center" | "left";
}) => {
  const { lang } = useLang();
  const isHi = lang === "hi";
  const sub = isHi ? (subtitleHi || subtitle) : subtitle;

  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      {isHi ? (
        hindi && (
          <h2 className="font-hindi text-3xl md:text-5xl text-primary leading-tight">{hindi}</h2>
        )
      ) : (
        <>
          {hindi && (
            <p className="font-hindi text-2xl md:text-3xl text-secondary mb-2">{hindi}</p>
          )}
          <h2 className="font-serif text-3xl md:text-5xl text-primary uppercase tracking-tight">
            {title}
          </h2>
        </>
      )}
      <div className={`flex items-center gap-3 mt-4 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-12 bg-secondary" />
        <span className="text-accent">◈</span>
        <span className="h-px w-12 bg-secondary" />
      </div>
      {sub && (
        <p className={`mt-5 text-primary/70 max-w-2xl ${align === "center" ? "mx-auto" : ""} ${isHi ? "font-hindi text-lg" : ""}`}>
          {sub}
        </p>
      )}
    </div>
  );
};
