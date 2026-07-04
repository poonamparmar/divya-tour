import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { getPooja, poojas } from "@/data/poojas";
import { ArrowLeft, Clock, Calendar, CheckCircle2 } from "lucide-react";
import { BookingDialog } from "@/components/BookingDialog";
import { useT } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";

const PoojaDetail = () => {
  const { slug } = useParams();
  const pooja = slug ? getPooja(slug) : undefined;
  const t = useT();
  const isHi = t("yes", "हाँ") === "हाँ";   // Simple way to detect Hindi

  if (!pooja) return <NotFound />;

  const related = poojas.filter((p) => p.slug !== pooja.slug).slice(0, 3);

  return (
    <Layout>
      {/* Hero Header */}
      <header className="relative h-[65vh] md:h-[75vh] flex items-center bg-maroon text-cream overflow-hidden">
        {pooja.image && (
          <img
            src={pooja.image}
            alt={pooja.name}
            className="absolute inset-0 w-full h-full object-cover brightness-75"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black/90" />

        <div className="relative max-w-5xl mx-auto px-6 z-10">
          <Link 
            to="/poojas" 
            className="inline-flex items-center gap-2 text-gold hover:text-cream text-sm uppercase tracking-widest mb-6"
          >
            <ArrowLeft size={16} /> {t("Back to All Poojas", "सभी पूजाओं में वापस")}
          </Link>

          {pooja.hindi && <h2 className="font-hindi text-4xl md:text-5xl text-gold mb-3">{pooja.hindi}</h2>}
          
          <h1 className="font-serif text-4xl md:text-6xl uppercase tracking-tight leading-tight">
            {pooja.name}
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-cream/90 leading-relaxed">
            {isHi ? pooja.shortDescriptionHi : pooja.shortDescription}
          </p>

          <div className="flex flex-wrap gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-gold" /> 
              {t("Duration", "समयावधि")}: <span className="font-medium">{pooja.duration}</span>
            </div>
            {pooja.bestTime && (
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gold" /> 
                {t("Best Time", "श्रेष्ठ समय")}: <span className="font-medium">{pooja.bestTime}</span>
              </div>
            )}
          </div>

          <div className="mt-10">
            <BookingDialog
              bookingType="pooja"
              itemName={pooja.name}
              trigger={<button className="btn-saffron text-lg px-10 py-4">
                {t("Book This Pooja", "यह पूजा बुक करें")}
              </button>}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div>
            <h3 className="font-serif text-3xl text-maroon uppercase mb-6 flex items-center gap-3">
              <span className="text-gold">◈</span> 
              {t("Why This Pooja Is Important", "यह पूजा क्यों महत्वपूर्ण है")}
            </h3>
            <p className="text-maroon/80 leading-relaxed text-lg">
              {isHi ? pooja.whyImportantHi : pooja.whyImportant}
            </p>
          </div>

          <div className="bg-cream border-l-4 border-secondary p-8">
            <h3 className="font-serif text-3xl text-maroon uppercase mb-6">
              {t("Problems This Pooja Solves", "यह पूजा किन समस्याओं का समाधान करती है")}
            </h3>
            <ul className="space-y-4">
              {(isHi ? pooja.problemsSolvedHi : pooja.problemsSolved).map((problem, i) => (
                <li key={i} className="flex gap-4 text-maroon/80">
                  <CheckCircle2 size={24} className="text-secondary mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-3xl text-maroon uppercase mb-6 flex items-center gap-3">
              <span className="text-gold">◈</span> 
              {t("Pooja Process", "पूजा की विधि")}
            </h3>
            <p className="text-maroon/80 leading-relaxed text-lg">
              {isHi ? pooja.processHi : pooja.process}
            </p>
          </div>

          <div className="bg-maroon text-cream p-10 text-center rounded-xl border-2 border-gold">
            <p className="font-hindi text-3xl text-gold mb-3">शुभ संकल्प लीजिए</p>
            <h3 className="text-2xl uppercase mb-4">
              {t("Ready to Perform This Pooja?", "क्या आप इस पूजा को करवाना चाहते हैं?")}
            </h3>
            <p className="max-w-xl mx-auto mb-8 text-cream/80">
              {t(
                "Our team will arrange pandit ji, muhurat, and all necessary arrangements for you.",
                "हमारी टीम पंडित जी, मुहूर्त और सभी आवश्यक व्यवस्थाएं आपके लिए करेगी।"
              )}
            </p>
            <BookingDialog
              bookingType="pooja"
              itemName={pooja.name}
              trigger={<button className="btn-saffron text-lg px-12 py-4">
                {t("Confirm My Booking", "मेरा बुकिंग कन्फर्म करें")}
              </button>}
            />
          </div>
        </div>
      </section>

      {/* Related Poojas */}
      <section className="py-16 px-6 bg-cream-dark/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-serif text-3xl text-maroon text-center mb-10">
            {t("Other Sacred Poojas", "अन्य पवित्र पूजाएं")}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link 
                key={p.slug} 
                to={`/poojas/${p.slug}`} 
                className="group bg-white border border-maroon/10 hover:border-secondary p-6 transition-all hover:shadow-lg"
              >
                {p.hindi && <p className="font-hindi text-secondary mb-2">{p.hindi}</p>}
                <h4 className="font-serif text-xl text-maroon group-hover:text-secondary transition-colors">
                  {p.name}
                </h4>
                <p className="text-sm text-maroon/70 mt-3 line-clamp-3">
                  {isHi ? p.shortDescriptionHi : p.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PoojaDetail;