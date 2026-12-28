"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

const QUICK_LINKS = [
  { label: "Full Gallery", href: "/gallery" },
  { label: "Chains & Mangalsutras", href: "/gallery?category=chains" },
  { label: "Haarams & Bridal", href: "/gallery?category=haarams" },
  { label: "Bangles & Kadas", href: "/gallery?category=bangles" },
  { label: "Certified Diamonds", href: "/gallery?category=diamonds" },
  { label: "Pure Silverware & Pooja", href: "/gallery?category=silverware" },
];

export function BhimaFooter() {
  const { shopInfo } = useStore();
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  const helpLinks = [
    { label: "916 HUID Assurance", href: "/#collections-section" },
    { label: "Customer Reviews", href: "/#reviews-section" },
    { label: "11-Month Chit Plans", href: "/#chit-schemes" },
    { label: "Book Bridal Viewing", href: buildWhatsAppUrl(shopInfo, `Hello ${shopInfo.name}, I would like to book a private bridal viewing.`) },
    { label: `Justdial Listing (${shopInfo.rating}★)`, href: shopInfo.justdialUrl },
    { label: "WhatsApp Concierge", href: buildWhatsAppUrl(shopInfo) },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="showroom-footer"
      className="relative w-full bg-[#FBF8F3] pt-6"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-[28px] border border-[#E5D8C8] bg-[#FFFDF9] p-6 sm:p-10 shadow-[0_12px_36px_rgba(58,11,22,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Column 1: Brand + Justdial + Direct Actions */}
            <div className="lg:col-span-4 flex flex-col">
              <Image
                src="/sites/sm/images/sm-jewellers-logo.png"
                alt="S.M. Jewellers"
                width={184}
                height={74}
                className="h-[60px] w-auto object-contain object-left"
              />
              <p className="mt-3 max-w-[330px] text-[13px] leading-relaxed text-[#6B5B4E]">
                Madurai&apos;s trusted showroom for BIS 916 hallmarked gold, certified diamonds, fine silverware, custom bridal commissions, and transparent gold chit schemes.
              </p>

              <a
                href={shopInfo.justdialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#E6D3A7] bg-[#FBF8F3] px-3.5 py-1.5 text-[12px] font-semibold text-[#3A0B16] transition hover:border-[#C69B3A]"
              >
                <Star className="h-3.5 w-3.5 fill-[#C69B3A] text-[#C69B3A]" />
                <span>{shopInfo.rating} / 5 Rated on Justdial</span>
                <ExternalLink className="h-3 w-3 text-[#B8882D]" />
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(shopInfo)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1ea952]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={`tel:${shopInfo.phonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#3A0B16] px-4 py-2.5 text-[13px] font-semibold text-[#3A0B16] transition hover:bg-[#F4ECE0]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Showroom</span>
                </a>
              </div>
            </div>

            {/* Column 2: Collections + Services */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              <div className="border-b border-[#EFE5D7] pb-3 sm:border-0 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenAcc(openAcc === "quick" ? null : "quick")}
                  className="flex w-full items-center justify-between text-left sm:pointer-events-none"
                >
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3A0B16]">
                    Collections
                  </h3>
                  <ChevronDown
                    className={`h-4 w-4 text-[#3A0B16] sm:hidden transition-transform ${
                      openAcc === "quick" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ul
                  className={`mt-3 space-y-2 text-[13px] text-[#6B5B4E] ${
                    openAcc === "quick" ? "block" : "hidden sm:block"
                  }`}
                >
                  {QUICK_LINKS.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:text-[#3A0B16] transition">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-b border-[#EFE5D7] pb-3 sm:border-0 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenAcc(openAcc === "help" ? null : "help")}
                  className="flex w-full items-center justify-between text-left sm:pointer-events-none"
                >
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3A0B16]">
                    Services
                  </h3>
                  <ChevronDown
                    className={`h-4 w-4 text-[#3A0B16] sm:hidden transition-transform ${
                      openAcc === "help" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ul
                  className={`mt-3 space-y-2 text-[13px] text-[#6B5B4E] ${
                    openAcc === "help" ? "block" : "hidden sm:block"
                  }`}
                >
                  {helpLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className="hover:text-[#3A0B16] transition"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Madurai Showroom Details + Map */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3A0B16]">
                Visit Our Madurai Showroom
              </h3>
              <div className="space-y-2 text-[13px] text-[#6B5B4E]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#B8882D] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{shopInfo.address}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#B8882D] shrink-0" />
                  <p>
                    <a
                      href={`tel:${shopInfo.phonePrimary.replace(/\s+/g, "")}`}
                      className="font-medium text-[#241916] hover:text-[#3A0B16]"
                    >
                      {shopInfo.phonePrimary}
                    </a>{" "}
                    /{" "}
                    <a
                      href={`tel:${shopInfo.phoneSecondary.replace(/\s+/g, "")}`}
                      className="hover:text-[#3A0B16]"
                    >
                      {shopInfo.phoneSecondary}
                    </a>
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#B8882D] shrink-0" />
                  <span>{shopInfo.hours}</span>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E5D8C8] h-36 bg-[#F4ECE0]">
                <iframe
                  title="S.M. Jewellers Madurai Location Map"
                  src="https://www.google.com/maps?q=SM+Jewellers+164+Munichalai+Road+Lakshmipuram+Madurai+625001&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Royal Burgundy Band */}
      <div className="w-full bg-[#3A0B16] px-4 py-6 text-center text-[#FAF5EC]">
        <div className="mx-auto max-w-[1200px] space-y-1.5 text-[12px]">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[#F2DE9A] uppercase tracking-[0.16em] text-[11px]">
            <span>Gold</span>
            <span className="opacity-50">•</span>
            <span>Silver</span>
            <span className="opacity-50">•</span>
            <span>Diamond</span>
            <span className="opacity-50">•</span>
            <span>{shopInfo.locationShort}</span>
            <span className="opacity-50">•</span>
            <Link href="/admin" className="underline/50 hover:text-white transition">
              Admin
            </Link>
          </div>
          <p className="text-[#FAF5EC]/85">
            © 2026 {shopInfo.name}, Madurai. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(shopInfo)}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat on WhatsApp with ${shopInfo.name}`}
        className="fixed bottom-20 right-5 z-[85] inline-flex items-center gap-2 rounded-full border border-[#C69B3A]/70 bg-[#3A0B16] p-3 sm:pl-4 sm:pr-5 sm:py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2DE9A] shadow-[0_12px_32px_rgba(38,6,14,0.4)] transition hover:scale-[1.04] hover:bg-[#26060E]"
      >
        <WhatsAppIcon className="h-5 w-5 sm:h-4 sm:w-4 shrink-0 text-[#25D366]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Floating Scroll to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-[80] flex h-11 w-11 items-center justify-center rounded-full border border-[#E5D8C8] bg-white text-[#3A0B16] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F4ECE0] cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
