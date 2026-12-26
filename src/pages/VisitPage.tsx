import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, Star, CheckCircle2, Send } from "lucide-react";
import { SplitText } from "../components/SplitText";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { SHOP_INFO, getWhatsAppUrl } from "../data/shopData";
import { SIGNATURE_EASE } from "../utils/math";

export function VisitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("Bridal Gold Necklace Sets");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 sm:px-8 lg:px-14 bg-burgundy-radial text-[#F8F1E4]">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D4AF37]">
            Madurai Flagship Showroom
          </span>
          <SplitText
            as="h1"
            mode="char"
            immediate
            text="Visit S.M. Jewellers"
            className="mt-2 font-display uppercase text-3xl min-[400px]:text-4xl sm:text-6xl font-bold leading-[1.1] tracking-[0.1em] sm:tracking-[0.12em] text-gold-gradient"
          />
          <SplitText
            as="p"
            mode="word"
            immediate
            delay={0.25}
            text="Experience our full gold, diamond, and silverware collections in person at Munichalai Road, Lakshmipuram, Madurai."
            className="mt-4 max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Showroom Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: SIGNATURE_EASE }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#2B0710] to-[#1A0308] p-6 space-y-5 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                <div className="min-w-0">
                  <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Showroom Address
                  </h2>
                  <p className="mt-1.5 text-sm text-[#F8F1E4] leading-relaxed text-pretty">
                    {SHOP_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D4AF37]/15">
                <Phone className="h-5 w-5 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                <div className="min-w-0">
                  <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Direct Phone
                  </h2>
                  <p className="mt-1.5 text-sm text-[#F8F1E4] tabular-nums">
                    <a
                      href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
                      className="hover:text-[#F6E7B8] font-medium"
                    >
                      <bdi>{SHOP_INFO.phonePrimary}</bdi>
                    </a>{" "}
                    &bull;{" "}
                    <a
                      href={`tel:${SHOP_INFO.phoneSecondary.replace(/\s+/g, "")}`}
                      className="hover:text-[#F6E7B8] font-medium"
                    >
                      <bdi>{SHOP_INFO.phoneSecondary}</bdi>
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D4AF37]/15">
                <Clock className="h-5 w-5 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                <div className="min-w-0">
                  <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Opening Hours
                  </h2>
                  <p className="mt-1.5 text-sm text-[#F8F1E4] tabular-nums">{SHOP_INFO.hours}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D4AF37]/15">
                <div className="flex items-center gap-2 text-xs font-medium text-[#F6E7B8]">
                  <Star className="h-4 w-4 shrink-0 fill-[#D4AF37] text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
                  <span className="tabular-nums">{SHOP_INFO.rating} / 5.0 Rated on Justdial</span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={SHOP_INFO.justdialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[#D4AF37] hover:underline"
                  >
                    View Listing &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#1A0308] h-64">
              <iframe
                title="S.M. Jewellers Madurai Location Map"
                src="https://www.google.com/maps?q=SM+Jewellers+164+Munichalai+Road+Lakshmipuram+Madurai+625001&output=embed"
                className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Private Appointment Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: SIGNATURE_EASE }}
            className="lg:col-span-7 rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#2B0710] to-[#1A0308] p-6 sm:p-10 shadow-[0_24px_65px_rgba(0,0,0,0.45)]"
          >
            <h2 className="font-editorial text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#F8F1E4] text-balance">
              Request a Private Bridal Viewing or Custom Enquiry
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#D8C9B4] leading-relaxed text-pretty">
              Reserve dedicated showroom time with our senior jewellery advisors near New Arun
              Hospital.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: SIGNATURE_EASE }}
                className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-[#360914] p-8 text-center space-y-3"
              >
                <CheckCircle2 className="h-10 w-10 text-[#D4AF37] mx-auto" strokeWidth={2} absoluteStrokeWidth />
                <h3 className="font-editorial text-2xl font-semibold leading-[1.2] text-[#F6E7B8] text-balance">
                  Enquiry Prepared for S.M. Jewellers
                </h3>
                <p className="text-sm text-[#D8C9B4] max-w-md mx-auto leading-relaxed text-pretty">
                  Thank you, <strong className="font-semibold text-white">{name}</strong>. For immediate
                  confirmation on <strong className="font-semibold text-[#F6E7B8]">{interest}</strong>, call us
                  directly at{" "}
                  <a
                    href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
                    className="text-[#D4AF37] font-semibold underline"
                  >
                    <bdi className="tabular-nums">{SHOP_INFO.phonePrimary}</bdi>
                  </a>
                  .
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={getWhatsAppUrl(
                      `Hello S.M. Jewellers, I'd like to book a showroom appointment.\nName: ${name}\nPhone: ${phone}\nInterest: ${interest}${notes.trim() ? `\nNotes: ${notes.trim()}` : ""}`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2DE9A] to-[#C4962C] ps-5 pe-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] transition hover:brightness-105"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setNotes("");
                    }}
                    className="rounded-full border border-[#D4AF37]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6E7B8] hover:bg-[#D4AF37]/15"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="visit-name" className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#160307]/80 px-4 py-3 text-base sm:text-sm text-[#F8F1E4] outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-phone" className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="visit-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#160307]/80 px-4 py-3 text-base sm:text-sm text-[#F8F1E4] outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="visit-interest" className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Collection / Service Interest
                  </label>
                  <select
                    id="visit-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#160307] px-4 py-3 text-base sm:text-sm text-[#F8F1E4] outline-none focus:border-[#D4AF37]"
                  >
                    <option>Bridal Gold Necklace Sets</option>
                    <option>916 Gold Bangles &amp; Jhumkas</option>
                    <option>Certified Diamond &amp; Platinum</option>
                    <option>Pure Silverware &amp; Pooja Articles</option>
                    <option>Gold &amp; Silver Chit Investment Scheme</option>
                    <option>Custom Jewellery Design</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="visit-notes" className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Notes / Preferred Visit Time
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share weight range, occasion date, or preferred visit hour…"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#160307]/80 px-4 py-3 text-base sm:text-sm text-[#F8F1E4] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2DE9A] to-[#C4962C] ps-7 pe-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] shadow-md transition hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
                  <span>Confirm Showroom Request</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
