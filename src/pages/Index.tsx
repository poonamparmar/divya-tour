import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { SectionTitle } from "@/components/SectionTitle";
import { places } from "@/data/places";
import { poojas } from "@/data/poojas";
import { vehicles } from "@/data/vehicles";
import { hotels } from "@/data/hotels";
import { nearbyPlaces } from "@/data/nearby";
import { ArrowRight } from "lucide-react";
import { useT } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

const featuredPlaces = places.slice(0, 3);
const featuredPoojas = poojas.slice(0, 3);
const featuredVehicles = vehicles.slice(0, 3);
const featuredHotels = hotels.slice(0, 3);
const featuredNearby = nearbyPlaces.slice(0, 3);

const Index = () => {
  const t = useT();

  return (
    <>
      <SEO
        title="Divya Tour | Ujjain Tour & Mahakaleshwar Darshan"
        description="Book Mahakaleshwar darshan, Ujjain tour packages, pooja services, hotels and vehicle booking with Divya Tour."
        url="https://divyatour.com/"
      />

      <Layout>
        <Hero />
        <TrustStrip />

      {/* Kumbh / Simhastha Banner */}
      <section className="relative bg-maroon text-cream py-14 md:py-20 px-6 overflow-hidden border-y-4 border-gold">
        <div className="absolute inset-0 pattern-dots opacity-20" />

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <p className="font-hindi text-2xl md:text-3xl text-gold tracking-wide">
            {t("Simhastha Kumbh Mela", "सिंहस्थ कुम्भ मेला")}
          </p>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-none">
            {t("Simhastha Kumbh 2028", "सिंहस्थ कुम्भ 2028")}
            <br />
            {t("Ujjain", "उज्जैन")}
          </h2>

          <p className="max-w-2xl mx-auto text-cream/90 text-lg leading-relaxed">
            {t(
              "Ujjain hosts the sacred Simhastha Kumbh Mela — the greatest spiritual gathering on earth. Explore divine temples, sacred ghats, and nearby spiritual destinations.",
              "उज्जैन पवित्र सिंहस्थ कुम्भ मेले का आयोजन करता है — यह विश्व का सबसे विशाल आध्यात्मिक संगम है। दिव्य मंदिरों, पवित्र घाटों और आसपास के आध्यात्मिक स्थलों का अनुभव करें।"
            )}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/contact"
              className="btn-saffron text-lg px-10 py-3.5 font-medium"
            >
              {t("Enquire Kumbh Packages", "कुम्भ पैकेज जानकारी")}
            </Link>

            <Link
              to="/hotels"
              className="btn-outline-cream text-lg px-8 py-3.5"
            >
              {t("Book Near Temple Stay", "मंदिर के पास ठहराव बुक करें")}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </section>

      {/* Famous Places */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            hindi="दर्शनीय स्थल"
            title={t(
              "Famous Places of Ujjain",
              "उज्जैन के प्रसिद्ध स्थल"
            )}
            subtitle={t(
              "From the supreme Mahakaleshwar Jyotirlinga to ancient ashrams of Lord Krishna — every corner of Ujjain breathes divinity.",
              "महाकालेश्वर ज्योतिर्लिंग से लेकर भगवान कृष्ण के प्राचीन आश्रमों तक — उज्जैन का हर कोना दिव्यता से भरा है।"
            )}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPlaces.map((p) => (
              <Link
                key={p.slug}
                to={`/places/${p.slug}`}
                className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-secondary"              >
                {/* IMAGE WRAPPER — yeh pattern har card mein lagao */}
<div className="aspect-[4/3] overflow-hidden rounded-2xl relative">
  <img
    src={p.image}
    alt={p.name}
    loading="lazy"
    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
  />
  {/* Dark overlay on hover */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
  {/* Bottom gradient — always visible */}
  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent rounded-b-2xl" />
</div>

                <div className="p-7">
                  {p.hindi && (
                    <p className="font-hindi text-xl md:text-2xl text-secondary font-medium mb-2">
                      {p.hindi}
                    </p>
                  )}

                  <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                    {p.name}
                  </h3>

                  <p className="text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed line-clamp-3">
                   {t(p.shortDescription, p.shortDescriptionHi || p.shortDescription)}</p>

                  <div className="flex items-center gap-2 mt-6 text-secondary text-xs font-bold uppercase tracking-[0.15em] group-hover:gap-3 transition-all">
                    {t("Read History", "इतिहास पढ़ें")}{" "}
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/places" className="btn-outline-maroon">
              {t("View All Places", "सभी स्थल देखें")}
            </Link>
          </div>
        </div>
      </section>

      {/* Poojas */}
      <section className="py-20 px-6 bg-cream-dark/50 border-y-2 border-maroon/10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            hindi="पूजा एवं अनुष्ठान"
            title={t(
              "Sacred Poojas of Ujjain",
              "उज्जैन की पवित्र पूजाएं"
            )}
            subtitle={t(
              "Ujjain is supreme on earth for Kaal Sarp, Mangal Dosh, Pitra Dosh and Mahamrityunjay rituals.",
              "काल सर्प, मंगल दोष, पितृ दोष और महामृत्युंजय अनुष्ठानों के लिए उज्जैन विश्व प्रसिद्ध है।"
            )}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPoojas.map((p) => (
              <Link
                key={p.slug}
                to={`/poojas/${p.slug}`}
                 className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-secondary"              >
                {/* IMAGE WRAPPER — yeh pattern har card mein lagao */}
<div className="aspect-[4/3] overflow-hidden rounded-2xl relative">
  <img
    src={p.image}
    alt={p.name}
    loading="lazy"
    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
  />
  {/* Dark overlay on hover */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
  {/* Bottom gradient — always visible */}
  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent rounded-b-2xl" />
</div>

                <div className="p-7">
                  {p.hindi && (
                    <p className="font-hindi text-xl md:text-2xl text-secondary font-medium mb-2">
                      {p.hindi}
                    </p>
                  )}

                  <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                    {p.name}
                  </h3>

                  <p className="text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed line-clamp-3">
{t(p.shortDescription, p.shortDescriptionHi || p.shortDescription)}</p>

                  <div className="flex items-center justify-between mt-6 pt-5 border-t border-maroon/10">
                    <span className="text-xs uppercase tracking-wider text-maroon/70 font-medium">
                      {t("Duration", "अवधि")}: {p.duration}
                    </span>

                    <ArrowRight
                      size={20}
                      className="text-secondary group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/poojas"
              className="btn-outline-maroon text-lg px-10 py-3.5"
            >
              {t(
                "View All Poojas & Rituals",
                "सभी पूजाएं एवं अनुष्ठान"
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* Vehicles */}
<section className="py-20 px-6">
  <div className="max-w-7xl mx-auto">
    <SectionTitle
      hindi="वाहन सेवा"
      title="Vehicles for Your Yatra"
      subtitle="From quick autos for city darshan to luxury tempo travellers for group pilgrimage."
    />

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredVehicles.map((v) => (
       <Link
  key={v.id}
  to="/vehicles"
  className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
>
  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative bg-muted">
    <img
      src={v.image}
      alt={v.type}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
  </div>

          <div className="p-7">
            <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">
              {v.capacity}
            </span>

            <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase mt-3 leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
              {v.type}
            </h3>

            <p className="text-sm text-maroon/60 mt-1">{v.example}</p>

            <p className="text-[15px] md:text-base text-maroon/75 mt-4 leading-relaxed">
{t(v.bestFor, v.bestForHi || v.bestFor)}            </p>
          </div>
        </Link>
      ))}
    </div>

    <div className="text-center mt-10">
      <Link to="/vehicles" className="btn-outline-maroon">
        View All Vehicles
      </Link>
    </div>
  </div>
</section>

{/* Hotels */}
<section className="py-20 px-6 bg-cream-dark/50 border-y-2 border-maroon/10">
  <div className="max-w-7xl mx-auto">
    <SectionTitle
      hindi="आवास"
      title="Stay in Ujjain"
      subtitle="From pilgrim dormitories to premium suites near Mahakaleshwar — comfortable rest for every yatri."
    />

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredHotels.map((h) => (
       <Link
  key={h.id}
  to="/hotels"
  className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
>
  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative bg-muted">
    <img
      src={h.image}
      alt={h.roomType}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
  </div>
          <div className="p-7">
            <div className="flex justify-between items-start">
              <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
                {h.roomType}
              </h3>

              <span
                className={`text-xs px-3 py-1 rounded font-medium ${
                  h.ac
                    ? "bg-secondary text-white"
                    : "bg-cream-dark text-maroon"
                }`}
              >
                {h.ac ? "AC" : "Non-AC"}
              </span>
            </div>

            <p className="text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed">
{t(h.description, h.descriptionHi || h.description)}            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {h.amenities.slice(0, 4).map((a) => (
                <li
                  key={a}
                  className="text-[10px] uppercase tracking-wider bg-cream-dark text-maroon px-2.5 py-1 rounded"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      ))}
    </div>

    <div className="text-center mt-10">
      <Link to="/hotels" className="btn-outline-maroon">
        All Stay Options
      </Link>
    </div>
  </div>
</section>


{/* Nearby Places */}
<section className="py-20 px-6">
  <div className="max-w-7xl mx-auto">
    <SectionTitle
      hindi="निकटवर्ती तीर्थ"
      title="Places Near Ujjain"
      subtitle="Extend your yatra — sacred and historic destinations within 200 km of Ujjain."
    />

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredNearby.map((p) => (
        <Link
  key={p.id}
  to="/nearby"
  className="group bg-cream border-2 border-maroon/15 rounded-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(139,0,0,0.18)] hover:border-gold/60 transition-all duration-500 hover:-translate-y-1"
>
  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative bg-muted">
    <img
      src={p.image}
      alt={p.name}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
  </div>
          <div className="p-7">
            {p.hindi && (
              <p className="font-hindi text-xl md:text-2xl text-secondary font-medium mb-2">
                {p.hindi}
              </p>
            )}

            <h3 className="font-serif text-2xl md:text-3xl text-maroon uppercase leading-tight font-bold tracking-tight group-hover:text-secondary transition-colors">
              {p.name}
            </h3>

            <p className="text-xs uppercase tracking-[0.15em] text-secondary font-bold mt-2">
              {p.distance}
            </p>

            <p className="text-sm text-maroon/60 mt-1 italic">
              {p.significance}
            </p>

            <p className="text-[15px] md:text-base text-maroon/80 mt-4 leading-relaxed line-clamp-3">
{t(p.description, p.descriptionHi || p.description)}
            </p>
          </div>
        </Link>
      ))}
    </div>

    <div className="text-center mt-12">
      <Link to="/nearby" className="btn-outline-maroon">
        View All Nearby Places
      </Link>
    </div>
  </div>
</section>


          </Layout>
    </>
  );
};

export default Index;