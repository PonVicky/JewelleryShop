import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { CheckCircle2, Hammer, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { SplitText } from "../components/SplitText";
import { SIGNATURE_EASE } from "../utils/math";

const STAGES = [
  {
    step: "01",
    title: "Consultation & Sketching",
    detail:
      "Share heirloom references, bridal sarees, or custom ideas at our Lakshmipuram showroom. We translate your vision into balanced caratage and weight estimates.",
    image: "/images/temple-haram.jpg",
  },
  {
    step: "02",
    title: "Traditional Madurai Goldsmithing",
    detail:
      "From hand-chiseled Nakshi temple motifs to precision diamond micro-setting, every ornament undergoes multi-stage inspection before polishing.",
    image: "/images/temple-lakshmi-haram.jpg",
  },
  {
    step: "03",
    title: "BIS 916 HUID Certification",
    detail:
      "Every finished gold piece is laser-hallmarked with a unique 6-digit HUID code so you can verify purity independently.",
    image: "/images/ring.jpg",
  },
];

export function CraftsmanshipPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const rightY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 sm:px-8 lg:px-14 bg-burgundy-radial text-[#F8F1E4]">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D4AF37]">
            Bespoke Atelier &amp; Purity
          </span>
          <SplitText
            as="h1"
            mode="char"
            immediate
            text="Craftsmanship"
            className="mt-2 font-display uppercase text-2xl min-[380px]:text-4xl sm:text-6xl font-bold leading-[1.1] tracking-[0.08em] sm:tracking-[0.12em] text-gold-gradient"
          />
          <SplitText
            as="p"
            mode="word"
            immediate
            delay={0.25}
            text="Where Madurai's heritage temple artistry meets certified modern precision across 22K gold, VVS diamonds, and pure sterling silver."
            className="mt-4 max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty"
          />
        </div>

        {/* Scroll-Tracked Split Gallery */}
        <div ref={galleryRef} className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div style={{ y: leftY }} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#2B0710] p-3 shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
              <img
                src="/images/pexels-bridal.jpg"
                alt="Handcrafted 22K Bridal Gold Necklace Set"
                className="w-full aspect-[4/3.4] object-cover rounded-xl outline outline-1 -outline-offset-1 outline-white/10"
              />
            </div>
          </motion.div>

          <motion.div style={{ y: rightY }} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              <Hammer className="h-4 w-4 shrink-0" strokeWidth={2} absoluteStrokeWidth />
              <span>Made to Measure</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#F8F1E4] text-balance">
              Custom Jewellery Commissions Tailored to Your Budget &amp; Weight
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty">
              Whether customizing a bridal choker width, matching antique Kemp stones to a
              Kanjeevaram silk saree, or engraving sterling silver ceremonial gifts, our artisans
              deliver transparent timelines and itemized weight breakdowns.
            </p>
            <ul className="space-y-3 text-sm text-[#F6E7B8]/95">
              {[
                "100% BIS 916 HUID Hallmarked Gold Guarantee",
                "Zero hidden deductions on old gold exchange",
                "Dedicated bridal & family shopping assistance",
                "Custom resizing, polishing, and restoration care",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
                  <span className="tabular-nums">{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Three Craft Stages */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-7">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: SIGNATURE_EASE }}
              className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2B0710] to-[#1A0308] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#130206]">
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                />
                <span className="absolute top-3 start-3 rounded-full bg-[#180307]/85 border border-[#D4AF37]/45 px-3 py-1 font-display text-xs font-semibold uppercase text-[#F6E7B8] tabular-nums">
                  Stage {stage.step}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-editorial text-2xl font-semibold leading-[1.2] text-[#F8F1E4] text-balance">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D8C9B4]/85 leading-relaxed text-pretty">
                  {stage.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: SIGNATURE_EASE }}
          className="mt-20 rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-r from-[#380915] via-[#26050D] to-[#380915] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2} absoluteStrokeWidth />
              <span>Visit Munichalai Showroom</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#F8F1E4] text-balance">
              Ready to Commission a Bespoke Heirloom?
            </h2>
          </div>

          <Link
            to="/visit"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2DE9A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] shadow-md shrink-0"
          >
            <Sparkles className="h-4 w-4 shrink-0" strokeWidth={2} absoluteStrokeWidth />
            <span>Book Appointment</span>
            <ArrowRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
