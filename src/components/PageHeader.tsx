import { useLang } from "@/contexts/LanguageContext";

export const PageHeader = ({
  hindi,
  title,
  subtitle,
  subtitleEn,
  subtitleHi,
}: {
  hindi?: string;
  title: string;
  subtitle?: string;
  subtitleEn?: string;
  subtitleHi?: string;
}) => {
  const { lang } = useLang();
  const isHi = lang === "hi";
  const sub = isHi ? (subtitleHi || subtitle) : (subtitleEn || subtitle);

  return (
    <header className="bg-maroon text-cream relative overflow-hidden">
      <div className="absolute inset-0 pattern-stripes opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-maroon-dark/40" />
      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-24 text-center">
        {isHi ? (
          hindi && (
            <h1 className="font-hindi text-4xl md:text-6xl text-gold animate-fade-in leading-tight">{hindi}</h1>
          )
        ) : (
          <>
            {hindi && (
              <h2 className="font-hindi text-3xl md:text-5xl text-gold mb-4 animate-fade-in">{hindi}</h2>
            )}
            <h1 className="font-serif text-4xl md:text-6xl uppercase tracking-tight animate-fade-up">
              {title}
            </h1>
          </>
        )}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="h-px w-16 bg-gold/50" />
          <span className="text-gold text-xl">◈</span>
          <span className="h-px w-16 bg-gold/50" />
        </div>
        {sub && (
          <p className={`mt-6 max-w-2xl mx-auto text-cream/85 leading-relaxed animate-fade-up delay-100 ${isHi ? "font-hindi text-lg" : ""}`}>
            {sub}
          </p>
        )}
      </div>
    </header>
  );
};
