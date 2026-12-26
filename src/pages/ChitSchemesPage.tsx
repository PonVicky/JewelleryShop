import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Coins, ShieldCheck, CalendarCheck, ArrowRight } from "lucide-react";
import { SplitText } from "../components/SplitText";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { SIGNATURE_EASE } from "../utils/math";
import { SHOP_INFO, getWhatsAppUrl } from "../data/shopData";

const PRESET_AMOUNTS = [2000, 5000, 10000, 20000, 50000];

export function ChitSchemesPage() {
  const [monthlyAmount, setMonthlyAmount] = useState(5000);
  const months = 11;
  const totalDeposited = monthlyAmount * months;
  const bonusBenefit = Math.round(monthlyAmount * 0.75);
  const maturityValue = totalDeposited + bonusBenefit;

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 sm:px-8 lg:px-14 bg-burgundy-radial text-[#F8F1E4]">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D4AF37]">
            Gold &amp; Silver Investment Plans
          </span>
          <SplitText
            as="h1"
            mode="char"
            immediate
            text="Gold Chit Schemes"
            className="mt-2 font-display uppercase text-3xl min-[400px]:text-4xl sm:text-6xl font-bold leading-[1.1] tracking-[0.1em] sm:tracking-[0.12em] text-gold-gradient"
          />
          <SplitText
            as="p"
            mode="word"
            immediate
            delay={0.25}
            text="Build your family's gold and silver reserves steadily every month with S.M. Jewellers' trusted 11-month savings plans in Madurai."
            className="mt-4 max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty tabular-nums"
          />
        </div>

        {/* Interactive Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: SIGNATURE_EASE }}
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#2B0710] to-[#1A0308] p-6 sm:p-11 shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
        >
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] font-semibold">
                Monthly Installment
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#F6E7B8] font-bold tabular-nums">
                &#8377;{monthlyAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <input
              type="range"
              min={1000}
              max={50000}
              step={500}
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              aria-label="Monthly Chit Installment"
              className="w-full accent-[#D4AF37] cursor-pointer"
            />

            <div className="flex flex-wrap gap-3">
              {PRESET_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setMonthlyAmount(amt)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tabular-nums transition ${
                    monthlyAmount === amt
                      ? "bg-[#D4AF37] text-[#1A0307]"
                      : "border border-[#D4AF37]/30 bg-[#360914] text-[#E4D5C0] hover:border-[#D4AF37]"
                  }`}
                >
                  &#8377;{amt.toLocaleString("en-IN")} / mo
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#170307]/70 p-4">
                <span className="text-xs uppercase tracking-wider text-[#D8C9B4]/75">
                  Plan Duration
                </span>
                <p className="mt-1 font-editorial text-2xl font-semibold leading-[1.2] text-[#F8F1E4] tabular-nums">
                  11 Months
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#170307]/70 p-4">
                <span className="text-xs uppercase tracking-wider text-[#D8C9B4]/75">
                  Your Savings
                </span>
                <p className="mt-1 font-editorial text-2xl font-semibold leading-[1.2] text-[#F8F1E4] tabular-nums">
                  &#8377;{totalDeposited.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#3D0B17]/75 p-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Estimated Value*
                </span>
                <p className="mt-1 font-editorial text-2xl leading-[1.2] text-[#F6E7B8] font-bold tabular-nums">
                  &#8377;{maturityValue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <p className="max-w-lg text-xs text-[#D8C9B4]/75 leading-relaxed text-pretty">
              *Illustrative showroom estimator. Exact bonus, zero-wastage slabs, and daily 22K
              weight-lock options are provided on enrollment at our Lakshmipuram showroom.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#340813]/75 p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#F8F1E4] text-balance">
                Why Enroll at S.M. Jewellers?
              </h2>
              <ul className="space-y-3 text-sm text-[#D8C9B4] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Coins className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                  <span className="text-pretty">Lock prevailing 22K gold rates every month or accumulate cash value.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                  <span className="text-pretty">Redeem seamlessly across Gold, Diamond, and Pure Silverware.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CalendarCheck className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" strokeWidth={1.5} absoluteStrokeWidth />
                  <span className="text-pretty">Passbook &amp; digital receipt tracking with dedicated showroom support.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <a
                href={getWhatsAppUrl(
                  `Hello S.M. Jewellers, I'd like to enquire about your 11-month Gold Chit Scheme for ₹${monthlyAmount.toLocaleString("en-IN")}/month (estimated maturity ₹${maturityValue.toLocaleString("en-IN")}).`,
                )}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2DE9A] ps-6 pe-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] transition hover:brightness-105"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Enroll via WhatsApp</span>
              </a>
              <Link
                to="/visit"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#2B0710]/85 ps-7 pe-[26px] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6E7B8] hover:bg-[#3F0B18]"
              >
                <span>Visit Showroom to Enroll</span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
              </Link>
              <a
                href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
                className="block w-full text-center text-xs font-semibold text-[#D4AF37] hover:underline pt-1"
              >
                Or call <bdi className="tabular-nums">{SHOP_INFO.phonePrimary}</bdi> for scheme brochure
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
