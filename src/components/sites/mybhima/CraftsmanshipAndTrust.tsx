"use client";

import Image from "next/image";
import { ArrowRight, Award, Gem, ShieldCheck, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SM_TRUST_ITEMS = [
  {
    label: "916 BIS Hallmarked",
    text: "100% HUID verified gold purity & clear caratage billing",
    icon: ShieldCheck,
  },
  {
    label: "4.9★ Justdial Rated",
    text: "Trusted family showroom on Munichalai Road, Madurai",
    icon: Award,
  },
  {
    label: "Certified Diamonds",
    text: "IGI certified VVS-EF diamonds & pure platinum bands",
    icon: Gem,
  },
  {
    label: "Pure Silverware",
    text: "925 & 999 hallmarked silver pooja articles & gifting",
    icon: Sparkles,
  },
];

export function CraftsmanshipAndTrust() {
  const { shopInfo } = useStore();
  return (
    <>
      {/* Heritage Purity Banner (100% S.M. Jewellers Photography) */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="relative mx-auto max-w-[1340px] min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-[28px] bg-[#26060E] shadow-xl">
          <Image
            src="/sites/sm/images/pexels-bridal.jpg"
            alt="S.M. Jewellers Madurai Bridal Craftsmanship"
            fill
            className="object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#21050C]/92 via-[#21050C]/60 to-[#21050C]/30" />

          <div className="relative z-10 flex min-h-[340px] sm:min-h-[420px] flex-col items-start justify-end p-7 sm:p-12 lg:p-16 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2DE9A]">
              Custom Bridal Commissions · Madurai
            </p>
            <h2 className="mt-2 max-w-[640px] font-libre text-[28px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.08]">
              Every Gram Verified with 916 BIS HUID Hallmarking
            </h2>
            <p className="mt-3 max-w-[500px] text-[14px] sm:text-[15px] text-[#F2E7D8]/90 leading-relaxed">
              Visit our showroom near New Arun Hospital on Munichalai Road for private bridal viewings, custom sketch commissions, and transparent gold exchange.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(shopInfo, `Hello ${shopInfo.name}, I would like to book a private bridal viewing.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#1ea952]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Book Bridal Viewing</span>
              </a>
              <a
                href="#showroom-footer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F2DE9A]/50 bg-white/10 px-5 py-2.5 text-[13.5px] font-semibold text-[#FFF9EE] backdrop-blur-sm transition hover:bg-white/20"
              >
                <span>Showroom Directions</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Assurance Strip */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pt-4 pb-14 sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
          <div className="lg:col-span-3 flex flex-col items-center text-center">
            <Image
              src="/sites/sm/images/sm-jewellers-logo.png"
              alt="S.M. Jewellers Crest"
              width={180}
              height={78}
              className="h-[78px] w-auto object-contain"
            />
            <p className="mt-3 text-[14px] font-bold tracking-[0.16em] text-[#3A0B16]">
              {shopInfo.name}
            </p>
            <div className="my-2 flex items-center gap-2 w-36" aria-hidden="true">
              <span className="h-px flex-1 bg-[#C69B3A]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C69B3A]" />
              <span className="h-px flex-1 bg-[#C69B3A]" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8882D]">
              GOLD · SILVER · DIAMOND
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {SM_TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center rounded-[22px] border border-[#E5D8C8] bg-white px-4 py-6 text-center shadow-[0_6px_18px_rgba(58,11,22,0.04)] transition hover:-translate-y-0.5 hover:border-[#C69B3A]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6D3A7] bg-[#FBF8F3] text-[#3A0B16] mb-3.5">
                    <Icon className="h-5 w-5 text-[#B8882D]" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[16px] sm:text-[18px] lg:text-[20px] font-bold leading-snug text-[#1A1A1A]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-[12px] sm:text-[12.5px] text-[#6B5B4E] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
