import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { places } from "@/data/places";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const Places = () => {
  const { lang } = useLang();
  const isHi = lang === "hi";

  return (
    <>
      <SEO
        title="Places to Visit in Ujjain | Divya Tour"
        description="Explore Mahakaleshwar Temple, Ram Ghat, Kal Bhairav and famous tourist places in Ujjain."
        url="https://divyatour.com/places"
      />

      <Layout>
        <PageHeader
          hindi="उज्जैन के दर्शनीय स्थल"
          title="Places to Visit in Ujjain"
          subtitleEn="From the eternal Mahakaleshwar Jyotirlinga to the meditation caves of Sage Bhartrihari — every place in Ujjain carries thousands of years of devotion."
          subtitleHi="चिरंतन महाकालेश्वर ज्योतिर्लिंग से लेकर ऋषि भर्तृहरि की साधना गुफाओं तक — उज्जैन का प्रत्येक स्थल हजारों वर्षों की भक्ति समेटे हुए है।"
        />

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {places.map((p) => (
                <Link
                  key={p.slug}
                  to={`/places/${p.slug}`}
                  className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative">
                    <img
                      src={p.image}
                      alt={`${p.name} temple in Ujjain`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>

                  <div className="p-7">
                    <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">
                      {isHi ? (p.categoryHi || p.category) : p.category}
                    </span>

                    {isHi ? (
                      <h3 className="font-hindi text-2xl md:text-3xl text-maroon uppercase mt-3 leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                        {p.nameHi || p.name}
                      </h3>
                    ) : (
                      <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase mt-3 leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                        {p.name}
                      </h3>
                    )}

                    <p
                      className={`text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed line-clamp-3 ${
                        isHi ? "font-hindi" : ""
                      }`}
                    >
                      {isHi
                        ? p.shortDescriptionHi || p.shortDescription
                        : p.shortDescription}
                    </p>

                    <div className="flex items-center gap-2 mt-6 text-secondary text-xs font-bold uppercase tracking-[0.15em] group-hover:gap-3 transition-all">
                      {isHi
                        ? "इतिहास पढ़ें"
                        : "Read History & Significance"}

                      <ArrowRight size={14} />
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

export default Places;