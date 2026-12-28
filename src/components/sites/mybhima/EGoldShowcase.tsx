"use client";

import { useState } from "react";
import { CalendarCheck, Coins, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function EGoldShowcase() {
  const { chit, shopInfo } = useStore();
  const presets = chit.presets.length > 0 ? chit.presets : [2000, 5000, 10000, 20000, 50000];
  const [monthlyAmount, setMonthlyAmount] = useState(presets[1] ?? presets[0] ?? 5000);
  const months = chit.durationMonths;
  const totalDeposited = monthlyAmount * months;
  const bonusBenefit = Math.round(monthlyAmount * (chit.bonusPercent / 100));
  const maturityValue = totalDeposited + bonusBenefit;

  return (
    <section
      id="chit-schemes"
      className="relative w-full overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #FAF3E3 0%, #F2E6CD 58%, #EBD9B7 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Gold & Silver Investment Plans"
          title="11-Month Gold Chit Estimator"
          subtitle="Build your family's gold and silver reserves steadily every month with transparent passbook savings in Madurai."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 rounded-[28px] border border-[#D4B87A]/60 bg-[#FFFDF9] p-6 sm:p-10 shadow-[0_22px_54px_rgba(58,11,22,0.1)]">
          {/* Left Interactive Slider & Results */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#B8882D]">
                  Monthly Installment
                </span>
                <span className="font-sans text-[28px] sm:text-[34px] font-semibold text-[#3A0B16] tabular-nums">
                  ₹{monthlyAmount.toLocaleString("en-IN")}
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
                className="mt-4 w-full accent-[#3A0B16] cursor-pointer"
              />

              <div className="mt-4 flex flex-wrap gap-2.5">
                {presets.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setMonthlyAmount(amt)}
                    className={`rounded-full px-4 py-2 text-[12px] font-semibold tabular-nums transition cursor-pointer ${
                      monthlyAmount === amt
                        ? "bg-[#3A0B16] text-[#F2DE9A]"
                        : "border border-[#E5D8C8] bg-[#FBF8F3] text-[#4E3E33] hover:border-[#C69B3A]"
                    }`}
                  >
                    ₹{amt.toLocaleString("en-IN")} / mo
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#EFE5D7] bg-[#FBF8F3] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#6B5B4E]">
                  Duration
                </p>
                <p className="mt-1 font-sans text-[22px] font-semibold text-[#241916]">
                  {months} Months
                </p>
              </div>
              <div className="rounded-2xl border border-[#EFE5D7] bg-[#FBF8F3] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#6B5B4E]">
                  Your Savings
                </p>
                <p className="mt-1 font-sans text-[22px] font-semibold text-[#241916] tabular-nums">
                  ₹{totalDeposited.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C69B3A] bg-[#3A0B16] p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2DE9A]">
                  Estimated Value*
                </p>
                <p className="mt-1 font-sans text-[22px] font-semibold text-[#FFF9EE] tabular-nums">
                  ₹{maturityValue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <p className="text-[12px] text-[#6B5B4E] leading-relaxed">
              *Illustrative showroom estimator. Exact bonus, zero-wastage slabs, and daily 22K weight-lock options are confirmed on enrollment at Munichalai Road, Madurai.
            </p>
          </div>

          {/* Right Benefits & WhatsApp Enrollment */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#3A0B16] p-6 sm:p-8 text-[#FAF5EC] space-y-6">
            <div className="space-y-4">
              <h3 className="font-libre text-[22px] font-bold text-[#FFF9EE] leading-snug">
                Why Enroll at {shopInfo.name}?
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#F2E7D8]/90 leading-relaxed">
                <li className="flex items-start gap-3">
                  <Coins className="h-4 w-4 text-[#C69B3A] shrink-0 mt-1" />
                  <span>Lock prevailing 22K gold rates every month or accumulate cash value.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#C69B3A] shrink-0 mt-1" />
                  <span>Redeem seamlessly across Gold, Diamond, and Pure Silverware.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CalendarCheck className="h-4 w-4 text-[#C69B3A] shrink-0 mt-1" />
                  <span>Passbook &amp; digital receipt tracking with dedicated showroom support.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl(
                  shopInfo,
                  `Hello ${shopInfo.name}, I'd like to enquire about your ${months}-month Gold Chit Scheme for ₹${monthlyAmount.toLocaleString(
                    "en-IN"
                  )}/month (estimated value ₹${maturityValue.toLocaleString("en-IN")}).`
                )}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#1ea952]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enroll via WhatsApp</span>
              </a>
              <a
                href={`tel:${shopInfo.phonePrimary.replace(/\s+/g, "")}`}
                className="block w-full rounded-full border border-[#C69B3A]/60 py-2.5 text-center text-[12.5px] font-semibold text-[#F2DE9A] hover:bg-white/10 transition"
              >
                Call {shopInfo.phonePrimary} for Brochure
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
