import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Award,
  Gem,
  ShieldCheck,
  Sparkles,
  Star,
  ArrowRight,
  Coins,
  MapPin,
} from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { ParallaxShowcase } from "../components/ParallaxShowcase";
import { StickyHeritageStory } from "../components/StickyHeritageStory";
import { GoldAuraShader } from "../components/GoldAuraShader";
import { SplitText } from "../components/SplitText";
import { REVIEW_HIGHLIGHTS, SHOP_INFO } from "../data/shopData";
import { SIGNATURE_EASE } from "../utils/math";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "916 BIS HUID Hallmarked",
    desc: "Every 22K gold ornament carries laser-etched HUID certification and transparent weight billing.",
  },
  {
    icon: Gem,
    title: "IGI Certified Diamonds",
    desc: "Natural VVS-EF diamonds and platinum bands graded for clarity, brilliance, and lifetime value.",
  },
  {
    icon: Coins,
    title: "Gold & Silver Chit Plans",
    desc: "Flexible monthly bullion investment schemes designed for weddings and festive milestones.",
  },
  {
    icon: Award,
    title: "4.9★ Madurai Trust",
    desc: "Recognized on Justdial near New Arun Hospital, Munichalai Road for warmth and purity.",
  },
];

export function HomePage({ ready = true }: { ready?: boolean }) {
  return (
    <main className="bg-[#180307] text-[#F8F1E4]">
      {/* 1. Flowing Silky Velvet Cloth + Internet-Picked Animated Jewellery */}
      <HeroSection ready={ready} />

      {/* 2. Purity & Trust Pillars — Rich Dark Burgundy & Antique Gold */}
      <section className="relative border-y border-[#D4AF37]/25 bg-gradient-to-r from-[#22040B] via-[#340813] to-[#22040B] py-16 sm:py-20 px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: i * 0.08, ease: SIGNATURE_EASE }}
                className="rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#3D0A16]/80 to-[#1D0409]/90 p-6 shadow-[0_14px_35px_rgba(0,0,0,0.35)] transition hover:border-[#D4AF37]/60"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F6E7B8]">
                  <Icon className="h-5 w-5" strokeWidth={2} absoluteStrokeWidth />
                </div>
                <h2 className="mt-4 font-editorial text-xl font-semibold leading-[1.25] text-[#F8F1E4] text-balance">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#D8C9B4]/85 leading-relaxed text-pretty">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Level Signature Creations Grid (Static aligned cards, Burgundy + Gold) */}
      <ParallaxShowcase />

      {/* 4. 300vh Sticky Heritage & Craftsmanship Storyteller */}
      <StickyHeritageStory />

      {/* 5. Gold Chit & Custom Atelier Banner (Dark Burgundy + Molten Gold GLSL Shader) */}
      <section className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-8 lg:px-14 border-b border-[#D4AF37]/25">
        <GoldAuraShader />
        <div className="relative z-10 mx-auto max-w-6xl rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#2B060E]/94 via-[#1E040A]/92 to-[#2B060E]/94 p-6 sm:p-14 shadow-[0_24px_65px_rgba(0,0,0,0.55)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#3B0A16]/85 ps-3.5 pe-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6E7B8]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
                <span>Bespoke Commissions &amp; Gold Savings</span>
              </div>

              <SplitText
                as="h2"
                mode="word"
                text="Plan Your Wedding Trousseau with Smart Gold Chit Schemes"
                className="font-editorial text-3xl sm:text-5xl font-semibold text-[#F8F1E4] leading-[1.12] tracking-[-0.015em]"
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: SIGNATURE_EASE }}
                className="max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty"
              >
                Accumulate pure 22K gold weight month by month with S.M. Jewellers&apos;
                transparent investment plans, or sit down with our master craftsmen at Munichalai
                Road to bring a custom bridal sketch to life.
              </motion.p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/chit-schemes"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2DE9A] to-[#C4962C] ps-7 pe-[26px] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] shadow-[0_10px_28px_rgba(212,175,55,0.3)] transition hover:scale-[1.03]"
                >
                  <span>Calculate Chit Plan</span>
                  <ArrowRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
                </Link>
                <Link
                  to="/craftsmanship"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#330812]/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6E7B8] transition hover:bg-[#490C1B]"
                >
                  <span>Custom Design Studio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
              {SHOP_INFO.services.map((service, idx) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: SIGNATURE_EASE }}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-[#380914]/70 p-4 text-xs sm:text-sm text-[#F6E7B8]/95 font-medium leading-normal"
                >
                  <span className="block text-xs font-display font-bold text-[#D4AF37] mb-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  {service}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Madurai Customer Reviews */}
      <section className="py-24 sm:py-28 px-4 sm:px-8 lg:px-14 bg-gradient-to-b from-[#1D0409] to-[#160307]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37] tabular-nums">
                4.9 / 5 Justdial Reputation
              </span>
              <SplitText
                as="h2"
                mode="word"
                text="Cherished by Families Across Madurai"
                className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-[-0.015em] text-[#F8F1E4]"
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#2B0710] ps-3.5 pe-4 py-2 text-xs font-medium text-[#F6E7B8] self-start md:self-auto">
              <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
              <span>Near New Arun Hospital, Lakshmipuram</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEW_HIGHLIGHTS.map((rev, idx) => (
              <motion.article
                key={rev.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: SIGNATURE_EASE }}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2B0710]/90 to-[#1B0409]/95 p-7 shadow-[0_14px_40px_rgba(0,0,0,0.4)]"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <Star key={sIdx} className="h-4 w-4 fill-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
                    ))}
                  </div>
                  <p className="mt-4 font-editorial text-lg sm:text-xl italic text-[#F8F1E4]/95 leading-relaxed text-pretty">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15">
                  <p className="text-sm font-semibold text-[#F6E7B8]">{rev.author}</p>
                  <p className="text-xs text-[#D8C9B4]/70">{rev.occasion}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
