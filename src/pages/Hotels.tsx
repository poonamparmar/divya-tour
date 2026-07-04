import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { BookingDialog } from "@/components/BookingDialog";

import { hotels } from "@/data/hotels";

import { Snowflake, CheckCircle2 } from "lucide-react";

import { useT } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const Hotels = () => {
  const t = useT();

  return (
    <>
      <SEO
        title="Hotels in Ujjain | Divya Tour"
        description="Book comfortable hotels and stay in Ujjain near Mahakaleshwar Temple with Divya Tour."
        url="https://divyatour.com/hotels"
      />

      <Layout>
        <PageHeader
          hindi="आवास सेवा"
          title={t("Hotel Stay in Ujjain", "उज्जैन में आवास")}
          subtitle={t(
            "Comfortable, clean accommodation for every yatri — from budget pilgrim dormitories to premium near-temple suites.",
            "हर यात्री के लिए आरामदायक, स्वच्छ आवास — बजट धर्मशाला से लेकर मंदिर के निकट प्रीमियम सुइट तक।"
          )}
        />

        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {hotels.map((h) => (
              <div
                key={h.id}
                className="bg-cream border-2 border-maroon/15 rounded-2xl flex flex-col overflow-hidden group hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Image Section */}
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img
                    src={h.image}
alt={`${h.roomType} hotel stay in Ujjain`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />

                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Overlay Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="font-serif text-3xl uppercase tracking-tight">
                      {t(h.roomType, h.roomTypeHi)}
                    </p>

                    <p className="text-cream/90 text-xs uppercase tracking-[0.2em] mt-1">
                      {t("Divya Stay", "दिव्य आवास")}
                    </p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-xl text-maroon uppercase group-hover:text-secondary transition-colors">
                      {t(h.roomType, h.roomTypeHi)}
                    </h3>

                    <span
                      className={`text-[10px] uppercase tracking-wider px-2 py-1 flex items-center gap-1 rounded ${
                        h.ac
                          ? "bg-secondary text-white"
                          : "bg-cream-dark text-maroon"
                      }`}
                    >
                      {h.ac && <Snowflake size={11} />}
                      {h.ac ? "AC" : t("Non-AC", "बिना AC")}
                    </span>
                  </div>

                  <p className="text-sm text-maroon/75 leading-relaxed">
                    {t(h.description, h.descriptionHi)}
                  </p>

                  <p className="text-xs text-maroon/70 mt-3">
                    <strong>{t("Best for", "सर्वोत्तम")}:</strong>{" "}
                    {t(h.bestFor, h.bestForHi)}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {h.amenities.map((a) => (
                      <li
                        key={a}
                        className="text-[10px] uppercase tracking-wider bg-cream-dark text-maroon px-2 py-1 flex items-center gap-1 rounded"
                      >
                        <CheckCircle2
                          size={9}
                          className="text-secondary"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5 border-t border-maroon/10">
                    <BookingDialog
                      bookingType="hotel"
                      itemName={h.roomType}
                      showGuests
                      trigger={
                        <button className="btn-saffron w-full">
                          {t("Book Now", "अभी बुक करें")}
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

export default Hotels;