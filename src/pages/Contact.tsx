import { useState } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useT } from "@/contexts/LanguageContext";
import emailjs from "@emailjs/browser";
import SEO from "@/components/SEO";

const Contact = () => {
  const t = useT();
  

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    preferred_date: "",
    message: "",
  });

  const onChange =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.message) {
      toast.error(
        t(
          "Please fill name, phone and message",
          "कृपया नाम, फ़ोन और संदेश भरें"
        )
      );
      return;
    }

    try {
      setLoading(true);

      // Save enquiry to Supabase
      const { error } = await supabase.from("enquiries").insert({
        name: form.name,
        phone: form.phone,
        email: form.email || null,
        message: form.preferred_date
          ? `Preferred Date: ${form.preferred_date}\n\n${form.message}`
          : form.message,
      });

      if (error) {
        toast.error(
          t(
            "Could not submit. Please try again.",
            "सबमिट नहीं हो सका। कृपया पुनः प्रयास करें।"
          )
        );
        setLoading(false);
        return;
      }

      // Build email — skip preferred_date if not filled
      const lines: string[] = [];
      if (form.preferred_date) lines.push(`📅 Preferred Date : ${form.preferred_date}`);
      lines.push(`💬 Message        : ${form.message}`);

      await emailjs.send(
        "service_kdpcqq9",
        "template_u90rbmi",
        {
          name:    form.name,
          phone:   form.phone,
          email:   form.email || "—",
          message: lines.join("\n"),
        },
        "ZO-YACNkHwsJjTfGQ"
      );

      toast.success(
        t(
          "Enquiry received! Our team will contact you shortly. Jai Shri Mahakal!",
          "आपकी जानकारी मिली! हमारी टीम जल्द संपर्क करेगी। जय श्री महाकाल!"
        )
      );

      setForm({ name: "", phone: "", email: "", preferred_date: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error(
        t(
          "Something went wrong. Please try again.",
          "कुछ गलत हो गया। कृपया पुनः प्रयास करें।"
        )
      );
    } finally {
      setLoading(false);
    }
  };


    return (
  <>
    <SEO
      title="Contact Divya Tour | Ujjain Tour Booking"
      description="Contact Divya Tour for Mahakaleshwar darshan, pooja booking, hotels, taxi and Ujjain tour packages."
      url="https://divyatour.com/contact"
    />

    <Layout>
      <PageHeader
        hindi="संपर्क करें"
        title={t("Contact & About Us", "संपर्क करें")}
        subtitle={t(
          "An Ujjain-rooted family of pandits, drivers and yatra coordinators dedicated to making your pilgrimage soulful and seamless.",
          "उज्जैन के पंडित, चालक और यात्रा समन्वयकों का एक परिवार — आपकी तीर्थयात्रा को सहज और दिव्य बनाने के लिए समर्पित।"
        )}
      />

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">

          {/* Left Section */}
          <div>
            <h2 className="font-serif text-3xl text-maroon uppercase mb-5">
              {t("About Divya Tour", "दिव्य टूर के बारे में")}
            </h2>

            <p className="text-maroon/80 leading-[1.8] mb-4">
              {t(
                "Divya Tour combines two souls of Ujjain — Divya, the world of pooja and ritual, and Tour, the world of travel and stay.",
                "दिव्य टूर उज्जैन की दो आत्माओं को जोड़ता है — दिव्य, पूजा और अनुष्ठान की दुनिया, और टूर, यात्रा और आवास की दुनिया।"
              )}
            </p>

            <p className="text-maroon/80 leading-[1.8] mb-4">
              {t(
                "Our team is rooted in Ujjain. Our pandits are traditional, Vedic-trained and registered.",
                "हमारी टीम उज्जैन की जड़ों से जुड़ी है। हमारे पंडित पारंपरिक, वैदिक-प्रशिक्षित और पंजीकृत हैं।"
              )}
            </p>

            <div className="mt-8 space-y-4">

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="text-secondary mt-1" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-maroon/60 font-bold">
                    {t("Address", "पता")}
                  </p>
                  <p className="text-maroon">
                    20, Narayan Pura, Sindhi Colony Square,
                    Above Relaxo Footwear Store,
                    near Teen Batti Square,
                    Ujjain, Madhya Pradesh 456010
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="text-secondary mt-1" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-maroon/60 font-bold">
                    {t("Phone", "फ़ोन")}
                  </p>
                  <p className="text-maroon">+91 6263636286 (24×7)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="text-secondary mt-1" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-maroon/60 font-bold">
                    {t("Email", "ईमेल")}
                  </p>
                  <p className="text-maroon">info.divyatour@gmail.com</p>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/916263636286"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 bg-[#25D366] text-white px-5 py-3 text-sm font-bold uppercase tracking-[0.15em]"
              >
                <MessageCircle size={16} />
                {t("Chat on WhatsApp", "व्हाट्सएप पर बात करें")}
              </a>
            </div>

            {/* Google Map */}
            <div className="mt-10 aspect-[4/3] border-4 border-gold/40 overflow-hidden">
              <iframe
                title="Globalytics Digital Pvt Ltd Ujjain"
                src="https://www.google.com/maps?q=Globalytics+Digital+Pvt+Ltd+Sindhi+Colony+Teen+Batti+Square+Ujjain+Madhya+Pradesh+456010&output=embed&z=17"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Section — Enquiry Form */}
          <div className="bg-cream border-2 border-maroon/15 p-7 md:p-9 sticky top-32">

            <h2 className="font-serif text-3xl text-maroon uppercase mb-2">
              {t("Send an Enquiry", "जानकारी भेजें")}
            </h2>

            <p className="text-sm text-maroon/70 mb-6">
              {t(
                "For poojas, vehicles, hotels or custom yatra packages — we'll respond within hours.",
                "पूजा, वाहन, होटल या विशेष यात्रा पैकेज के लिए — हम कुछ घंटों में जवाब देंगे।"
              )}
            </p>

            <form onSubmit={onSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                  {t("Full Name *", "पूरा नाम *")}
                </Label>
                <Input
                  value={form.name}
                  onChange={onChange("name")}
                  required
                  className="border-maroon/30 bg-white"
                />
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                    {t("Phone *", "फ़ोन *")}
                  </Label>
                  <Input
                    value={form.phone}
                    onChange={onChange("phone")}
                    required
                    type="tel"
                    className="border-maroon/30 bg-white"
                  />
                </div>
                <div>
                  <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                    {t("Email", "ईमेल")}
                  </Label>
                  <Input
                    value={form.email}
                    onChange={onChange("email")}
                    type="email"
                    className="border-maroon/30 bg-white"
                  />
                </div>
              </div>

              {/* Preferred Date ← NEW */}
              <div>
                <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                  {t("Preferred Visit Date", "यात्रा की पसंदीदा तारीख")}
                </Label>
                <Input
                  value={form.preferred_date}
                  onChange={onChange("preferred_date")}
                  type="date"
                  className="border-maroon/30 bg-white"
                />
              </div>

              {/* Message */}
              <div>
                <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                  {t("Message *", "संदेश *")}
                </Label>
                <Textarea
                  value={form.message}
                  onChange={onChange("message")}
                  rows={5}
                  required
                  placeholder={t(
                    "Tell us about your yatra plan, dates, group size…",
                    "अपनी यात्रा योजना, तिथि, समूह का आकार बताएं…"
                  )}
                  className="border-maroon/30 bg-white"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-saffron w-full disabled:opacity-60"
              >
                {loading
                  ? t("Sending…", "भेजा जा रहा है…")
                  : t("Send Enquiry", "जानकारी भेजें")}
              </button>

            </form>
          </div>
        </div>
      </section>
    </Layout>
      </>

  );
  
};

export default Contact;