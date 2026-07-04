import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { poojas } from "@/data/poojas";
import { ArrowRight, Clock } from "lucide-react";
import { useT } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const Poojas = () => {
  const t = useT();

  return (
    <>
      <SEO
        title="Ujjain Pooja Services | Divya Tour"
        description="Book Kaal Sarp Dosh Puja, Mangal Dosh Puja, Rudrabhishek, Mahamrityunjay Jaap and spiritual pooja services in Ujjain."
        url="https://divyatour.com/poojas"
      />

      <Layout>
        <PageHeader
          hindi="पूजा एवं अनुष्ठान"
          title={t("Poojas & Rituals", "पूजा एवं अनुष्ठान")}
          subtitle={t(
            "Ujjain is supreme on earth for Kaal Sarp, Mangal Dosh, Pitra Dosh and Mahamrityunjay rituals. Every pooja conducted by trained, traditional Brahmins of Ujjain.",
            "काल सर्प, मंगल दोष, पितृ दोष और महामृत्युंजय अनुष्ठानों के लिए उज्जैन सर्वश्रेष्ठ है। प्रत्येक पूजा उज्जैन के प्रशिक्षित, पारंपरिक ब्राह्मणों द्वारा की जाती है।"
          )}
        />

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {poojas.map((p, i) => (
                <Link
                  key={p.slug}
                  to={`/poojas/${p.slug}`}
                  className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative">
                    <img
                      src={p.image}
                      alt={`${p.name} pooja in Ujjain`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>

                  <div className="p-7 flex-1 flex flex-col">
                    {p.hindi && (
                      <p className="font-hindi text-xl md:text-2xl text-secondary font-medium mb-2">
                        {p.hindi}
                      </p>
                    )}

                    <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                      {p.name}
                    </h3>

                    <p className="text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed line-clamp-4 flex-1">
                      {p.shortDescription}
                    </p>

                    <div className="flex items-center justify-between mt-6 pt-5 border-t border-maroon/10">
                      <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-maroon/70 font-medium">
                        <Clock size={14} />
                        {t("Duration", "अवधि")}: {p.duration}
                      </span>

                      <div className="flex items-center gap-3">
                        <Link
                          to={`/contact?pooja=${p.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm font-bold uppercase tracking-widest px-6 py-2.5 bg-maroon text-gold hover:bg-secondary hover:text-white transition-colors rounded-sm"
                        >
                          {t("Book Now", "अभी बुक करें")}
                        </Link>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Poojas;