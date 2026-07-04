import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { getPlace, places } from "@/data/places";
import { ArrowLeft, Clock, MapPin, Sparkles } from "lucide-react";
import { BookingDialog } from "@/components/BookingDialog";
import NotFound from "./NotFound";
import { useLang } from "@/contexts/LanguageContext";

const PlaceDetail = () => {
  const { slug } = useParams();
  const place = slug ? getPlace(slug) : undefined;
  const { lang } = useLang();
  const isHi = lang === "hi";
  if (!place) return <NotFound />;

  const related = places.filter((p) => p.slug !== place.slug).slice(0, 3);

  const pick = <T,>(en: T, hi?: T): T => (isHi && hi !== undefined ? hi : en);
  const hClass = isHi ? "font-hindi" : "font-serif uppercase";

  return (
    <Layout>
      {/* Hero with image */}
      <header className="relative bg-maroon text-cream">
        <div className="absolute inset-0">
          <img src={place.image} alt={place.name} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/80 via-maroon/70 to-maroon" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-28">
          <Link to="/places" className="inline-flex items-center gap-2 text-gold hover:text-cream text-xs uppercase tracking-[0.2em] mb-6">
            <ArrowLeft size={14} /> {isHi ? "सभी स्थल" : "All Places"}
          </Link>
          <span className="text-xs uppercase tracking-[0.25em] text-secondary font-bold">
            {pick(place.category, place.categoryHi)}
          </span>
          {isHi ? (
            <h1 className="font-hindi text-4xl md:text-6xl text-gold mt-3 leading-tight">{place.nameHi || place.name}</h1>
          ) : (
            <>
              {place.hindi && <h2 className="font-hindi text-4xl md:text-5xl text-gold mt-3">{place.hindi}</h2>}
              <h1 className="font-serif text-4xl md:text-6xl uppercase tracking-tight mt-2">{place.name}</h1>
            </>
          )}
          <p className={`mt-6 max-w-2xl text-cream/85 leading-relaxed text-lg ${isHi ? "font-hindi" : ""}`}>
            {pick(place.shortDescription, place.shortDescriptionHi)}
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <BookingDialog
              bookingType="vehicle"
              itemName={`Vehicle to ${place.name}`}
              showGuests
              trigger={<button className="btn-saffron">{isHi ? "वाहन बुक करें" : "Book Vehicle to Visit"}</button>}
            />
            <Link to="/poojas" className="btn-outline-maroon !border-gold !text-gold hover:!bg-gold hover:!text-maroon">
              {isHi ? "सम्बंधित पूजाएँ" : "See Related Poojas"}
            </Link>
          </div>
        </div>
      </header>

      {/* Featured image */}
      <section className="px-6 -mt-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="border-4 border-gold shadow-2xl overflow-hidden bg-muted aspect-[16/9]">
            <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-[1fr_280px] gap-12">
          <div className="space-y-12">
            <div>
              <h3 className={`text-3xl text-maroon mb-5 flex items-center gap-3 ${hClass}`}>
                <span className="text-gold text-xl">◈</span> {isHi ? "इतिहास" : "History"}
              </h3>
              <p className={`text-maroon/85 leading-[1.8] ${isHi ? "font-hindi text-lg" : ""}`}>
                {pick(place.history, place.historyHi)}
              </p>
            </div>

            <div>
              <h3 className={`text-3xl text-maroon mb-5 flex items-center gap-3 ${hClass}`}>
                <span className="text-gold text-xl">◈</span> {isHi ? "धार्मिक महत्त्व" : "Religious Significance"}
              </h3>
              <p className={`text-maroon/85 leading-[1.8] ${isHi ? "font-hindi text-lg" : ""}`}>
                {pick(place.significance, place.significanceHi)}
              </p>
            </div>

            <div>
              <h3 className={`text-3xl text-maroon mb-5 flex items-center gap-3 ${hClass}`}>
                <span className="text-gold text-xl">◈</span> {isHi ? "क्यों प्रसिद्ध है" : "Why It Is Famous"}
              </h3>
              <ul className="space-y-3">
                {pick(place.whyFamous, place.whyFamousHi)?.map((w, i) => (
                  <li key={i} className={`flex gap-3 text-maroon/85 leading-relaxed ${isHi ? "font-hindi text-lg" : ""}`}>
                    <Sparkles size={18} className="text-secondary mt-1 shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {place.tips && (
              <div className="bg-cream-dark/60 border-l-4 border-secondary p-6">
                <h3 className={`text-xl text-maroon mb-3 ${hClass}`}>{isHi ? "यात्री सुझाव" : "Yatri Tips"}</h3>
                <ul className="space-y-2">
                  {pick(place.tips, place.tipsHi)?.map((t, i) => (
                    <li key={i} className={`text-sm text-maroon/80 flex gap-2 ${isHi ? "font-hindi text-base" : ""}`}>
                      <span className="text-secondary">•</span> {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-cream border-2 border-maroon/15 p-5 sticky top-32">
              <h4 className={`text-lg text-maroon mb-4 ${hClass}`}>{isHi ? "यात्रा जानकारी" : "Visit Info"}</h4>
              {place.timings && (
                <div className="flex gap-3 mb-4">
                  <Clock size={18} className="text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-maroon/60">{isHi ? "समय" : "Timings"}</p>
                    <p className={`text-sm text-maroon ${isHi ? "font-hindi text-base" : ""}`}>
                      {pick(place.timings, place.timingsHi)}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex gap-3 mb-5">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-maroon/60">{isHi ? "स्थान" : "Location"}</p>
                  <p className={`text-sm text-maroon ${isHi ? "font-hindi text-base" : ""}`}>
                    {isHi ? "उज्जैन, मध्य प्रदेश" : "Ujjain, Madhya Pradesh"}
                  </p>
                </div>
              </div>
              <BookingDialog
                bookingType="vehicle"
                itemName={`Vehicle to ${place.name}`}
                showGuests
                trigger={<button className="btn-saffron w-full !px-4 !text-xs">{isHi ? "वाहन बुक करें" : "Book Vehicle"}</button>}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 px-6 bg-cream-dark/50 border-t-2 border-maroon/10">
        <div className="max-w-6xl mx-auto">
          <h3 className={`text-2xl md:text-3xl text-maroon mb-8 text-center ${hClass}`}>
            {isHi ? "उज्जैन के अन्य पवित्र स्थल" : "Other Sacred Places in Ujjain"}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.slug} to={`/places/${p.slug}`} className="group bg-cream border-2 border-maroon/15 hover:border-secondary transition-all">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  {isHi ? (
                    <h4 className="font-hindi text-lg text-maroon">{p.nameHi || p.name}</h4>
                  ) : (
                    <h4 className="font-serif text-lg text-maroon uppercase">{p.name}</h4>
                  )}
                  <p className={`text-xs text-maroon/70 mt-2 line-clamp-2 ${isHi ? "font-hindi text-sm" : ""}`}>
                    {pick(p.shortDescription, p.shortDescriptionHi)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PlaceDetail;
