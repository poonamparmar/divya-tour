const stats = [
    { value: "30+", label: "Pooja Services" },
  { value: "50+", label: "Verified Pandits" },
    { value: "200+", label: "Happy Yatries" },
    { value: "24×7", label: "Yatri Support" },

];

export const TrustStrip = () => (
  <section className="bg-cream-dark border-y-4 border-maroon-dark py-10 relative overflow-hidden">
    <div className="absolute inset-0 pattern-dots opacity-30" />
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-20 gap-y-8 text-maroon">
        {stats.map((s, i) => (
          <div key={s.label} className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2 text-center group">
              <span className="font-serif text-4xl text-maroon group-hover:text-secondary transition-colors">{s.value}</span>
              <span className="uppercase tracking-[0.15em] text-xs font-bold border-t border-maroon/20 pt-2 w-32">
                {s.label}
              </span>
            </div>
            {i < stats.length - 1 && <div className="hidden md:block w-px h-16 bg-maroon/20" />}
          </div>
        ))}
      </div>
    </div>
  </section>
);
