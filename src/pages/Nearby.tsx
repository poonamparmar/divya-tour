import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { nearbyPlaces } from "@/data/nearby";
import { MapPin, Sparkles } from "lucide-react";
import { BookingDialog } from "@/components/BookingDialog";
import { useT } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const Nearby = () => {
  const t = useT();

  return (
    <>
      <SEO
        title="Nearby Places to Visit from Ujjain | Divya Tour"
        description="Explore Omkareshwar, Maheshwar, Mandu and famous nearby spiritual destinations from Ujjain with Divya Tour."
        url="https://divyatour.com/nearby"
      />

      <Layout>
        <PageHeader
          hindi="निकटवर्ती तीर्थ"
          title={t("Nearby Famous Places", "निकटवर्ती प्रसिद्ध स्थल")}
          subtitle={t(
            "Day trips and weekend yatras from Ujjain — Jyotirlingas, Shakti Peeths and historic forts within easy reach.",
            "उज्जैन से दिन की यात्रा और सप्ताहांत यात्रा — ज्योतिर्लिंग, शक्तिपीठ और ऐतिहासिक किले आसानी से पहुंच योग्य।"
          )}
        />

        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {nearbyPlaces.map((n) => (
              <div
                key={n.id}
                className="bg-cream border-2 border-maroon/15 rounded-2xl flex flex-col overflow-hidden group hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Image Section */}
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img
                    src={n.image}
                    alt={`${n.name} near Ujjain`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />

                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Distance Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[11px] uppercase tracking-[0.15em] bg-maroon text-gold px-3 py-1.5 font-bold flex items-center gap-1.5 rounded-full">
                      <MapPin size={11} />
                      {n.distance}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl text-maroon uppercase group-hover:text-secondary transition-colors leading-tight font-bold">
                    {t(n.name, n.hindi || n.name)}
                  </h3>

                  <p className="text-sm text-secondary font-bold uppercase tracking-wider mt-3 flex items-center gap-2">
                    <Sparkles size={13} />
                    {t(
                      n.significance,
                      n.significanceHi || n.significance
                    )}
                  </p>

                  <p className="text-sm text-maroon/80 mt-3 leading-relaxed line-clamp-3">
                    {t(n.description, n.descriptionHi)}
                  </p>

                  <div className="mt-auto pt-5 border-t border-maroon/10">
                    <BookingDialog
                      bookingType="vehicle"
                      itemName={`Day Trip to ${n.name}`}
                      showGuests
                      trigger={
                        <button className="btn-saffron w-full">
                          {t(
                            "Plan Day Trip",
                            "यात्रा योजना बनाएं"
                          )}
                        </button>
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Nearby;