import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { vehicles } from "@/data/vehicles";
import { CheckCircle2 } from "lucide-react";
import { BookingDialog } from "@/components/BookingDialog";
import { useT } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const Vehicles = () => {
  const t = useT();

  return (
    <>
      <SEO
        title="Ujjain Vehicle Booking | Divya Tour"
        description="Book taxi, SUV, Tempo Traveller and comfortable vehicles in Ujjain for Mahakal darshan, sightseeing and group trips."
        url="https://divyatour.com/vehicles"
      />

      <Layout>
        <PageHeader
          hindi="वाहन बुकिंग"
          title={t("Vehicle Booking", "वाहन बुकिंग")}
          subtitle={t(
            "Reliable, well-maintained vehicles with experienced local drivers — for city darshan, day trips and group pilgrimages.",
            "अनुभवी स्थानीय चालकों के साथ विश्वसनीय, सुव्यवस्थित वाहन — शहर दर्शन, दिन की यात्रा और समूह तीर्थयात्रा के लिए।"
          )}
        />

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="group bg-cream border-2 border-maroon/15 rounded-2xl flex flex-col overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Image Section */}
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl bg-muted">
                  <img
                    src={v.image}
                    alt={`${v.type} vehicle booking in Ujjain`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />

                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content Section */}
                <div className="p-7 flex-1 flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">
                    {v.example}
                  </span>

                  <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase mt-3 leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                    {t(v.type, v.type)}
                  </h3>

                  <p className="text-sm text-maroon/60 mt-1">
                    {v.capacity}
                  </p>

                  <p className="text-[15px] md:text-base text-maroon/75 mt-5 leading-relaxed flex-1">
                    <strong>{t("Best for", "सर्वोत्तम")}:</strong>{" "}
                    {t(v.bestFor, v.bestForHi)}
                  </p>

                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {v.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-maroon/75"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-secondary mt-0.5 shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 border-t border-maroon/10">
                    <BookingDialog
                      bookingType="vehicle"
                      itemName={v.type}
                      showGuests
                      trigger={
                        <button className="btn-saffron w-full">
                          {t("Book Now", "बुक करें")}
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

export default Vehicles;