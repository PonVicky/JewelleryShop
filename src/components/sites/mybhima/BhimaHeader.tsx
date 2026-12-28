"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { computeStoreProduct, formatINR } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { useCart } from "./CartContext";

const POPULAR_SEARCHES = [
  "temple haram",
  "jhumka",
  "diamond ring",
  "silver pooja",
  "bangles",
  "mangalsutra",
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Chains", href: "/gallery?category=chains" },
  { label: "Rings", href: "/gallery?category=rings" },
  { label: "Bangles", href: "/gallery?category=bangles" },
  { label: "Haarams", href: "/gallery?category=haarams" },
  { label: "Diamonds", href: "/gallery?category=diamonds" },
  { label: "Silverware", href: "/gallery?category=silverware" },
  { label: "Gold Chit Plans", href: "/#chit-schemes" },
  { label: "Visit Showroom", href: "/#showroom-footer" },
];

export function BhimaHeader() {
  const { rates, products, shopInfo } = useStore();
  const { openProduct } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tickerItems = [
    `22K GOLD ₹${rates.gold22k.toLocaleString("en-IN")}/G`,
    `24K GOLD ₹${rates.gold24k.toLocaleString("en-IN")}/G`,
    `18K GOLD ₹${rates.gold18k.toLocaleString("en-IN")}/G`,
    `SILVER ₹${rates.silver999.toLocaleString("en-IN")}/G`,
    shopInfo.locationShort.toUpperCase(),
    `★ ${shopInfo.rating}/5 JUSTDIAL VERIFIED`,
    shopInfo.hours.toUpperCase(),
  ];

  const pricedProducts = products.map((p) => computeStoreProduct(p, rates));
  const filteredProducts = searchQuery.trim()
    ? pricedProducts
        .filter((p) =>
          `${p.name} ${p.description} ${p.galleryCategoryLabel}`
            .toLowerCase()
            .includes(searchQuery.trim().toLowerCase())
        )
        .slice(0, 3)
    : pricedProducts.slice(0, 3);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-[60] w-full rounded-b-[18px] sm:rounded-b-[22px] border-b border-[#E5D8C8] bg-[#FFFDF9]/95 backdrop-blur-md shadow-[0px_6px_22px_rgba(58,11,22,0.06)]">
        {/* Row 1: Live Metal Rate & Showroom Ticker */}
        <div className="w-full overflow-hidden bg-[#3A0B16] py-1.5">
          <div className="animate-bhima-marquee items-center">
            {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="mx-5 flex items-center gap-5 whitespace-nowrap text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.06em] text-[#F2E2BA]"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rotate-45 bg-[#C69B3A]" />
                </span>
              )
            )}
          </div>
        </div>

        {/* Row 2: Clean Main Bar (Logo · Search · Chit Plan — no camera/mic, no bag/account icons) */}
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#241916] hover:bg-[#F4ECE0] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="block shrink-0" aria-label="S.M. Jewellers Home">
              <Image
                src="/sites/sm/images/sm-jewellers-logo.png"
                alt="S.M. Jewellers"
                width={156}
                height={62}
                priority
                className="h-[38px] w-auto sm:h-[48px] lg:h-[54px] object-contain"
              />
            </Link>
          </div>

          {/* Center: Clean Search Bar (Desktop) */}
          <div className="relative hidden flex-1 max-w-[540px] lg:block">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full items-center gap-3 rounded-full border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-2.5 text-left transition hover:border-[#C69B3A] cursor-text"
            >
              <Search className="h-4 w-4 text-[#6B5B4E] shrink-0" />
              <span className="flex-1 text-[14px] text-[#6B5B4E]/80">
                {searchQuery || "Search temple haram, jhumkas, rings, silver..."}
              </span>
            </button>
          </div>

          {/* Right: Single Animated Chit Plan Pill */}
          <a
            href="#chit-schemes"
            className="flex items-center gap-2 rounded-full border border-[#C69B3A]/60 bg-gradient-to-r from-[#FAF3E3] to-[#F1E2BE] pl-1.5 pr-4 py-1 transition hover:shadow-md shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#3A0B16] p-1 shrink-0">
              <Image
                src="/sites/sm/images/sm-jewellers-logo.png"
                alt=""
                width={26}
                height={26}
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="relative h-5 w-[68px] overflow-hidden text-[12px] sm:text-[13px] font-semibold text-[#3A0B16]">
              <span className="animate-bhima-cta-swap flex flex-col">
                <span className="flex h-5 items-center leading-none">Save Now</span>
                <span className="flex h-5 items-center leading-none">Chit Plan</span>
              </span>
            </span>
          </a>
        </div>

        {/* Mobile Search Bar (no camera/mic) */}
        <div className="px-4 pb-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex w-full items-center gap-2.5 rounded-full border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-2 text-left cursor-text"
          >
            <Search className="h-4 w-4 text-[#6B5B4E] shrink-0" />
            <span className="flex-1 text-[13px] text-[#6B5B4E]/80">
              Search jewellery collections...
            </span>
          </button>
        </div>

        {/* Row 3: Clean Text Category Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden h-[46px] w-full items-center border-t border-[#EFE5D7] lg:flex"
        >
          <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[12.5px] font-medium tracking-[0.02em] transition hover:text-[#B8882D] whitespace-nowrap ${
                  link.label === "Gallery"
                    ? "font-semibold text-[#3A0B16]"
                    : "text-[#3A2822]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Search Popover Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Jewellery"
        >
          <div
            className="w-full max-w-[740px] overflow-hidden rounded-3xl border border-[#E5D8C8] bg-white shadow-2xl animate-bhima-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#EFE5D7] px-5 py-4">
              <Search className="h-5 w-5 text-[#3A0B16] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search temple haram, jhumkas, diamond rings, silver..."
                className="flex-1 bg-transparent text-[15px] font-medium text-[#241916] placeholder:text-[#6B5B4E]/60 outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F4ECE0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B5B4E] mb-3">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E5D8C8] bg-[#FBF8F3] px-3.5 py-1.5 text-[13px] font-medium text-[#241916] transition hover:border-[#3A0B16] hover:text-[#3A0B16] cursor-pointer"
                    >
                      <span>{term}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B8882D]" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B5B4E] mb-3">
                  {searchQuery.trim() ? "Matching Pieces" : "Featured at S.M. Jewellers"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        openProduct(product);
                      }}
                      className="flex sm:flex-col items-center sm:items-stretch gap-3 rounded-2xl border border-[#E5D8C8] bg-white p-2.5 text-left transition hover:border-[#C69B3A] hover:shadow-md cursor-pointer"
                    >
                      <div className="relative h-16 w-16 sm:h-28 sm:w-full shrink-0 overflow-hidden rounded-xl bg-[#F4ECE0]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-[#3A0B16] line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-[#6B5B4E]">
                          {product.purity}
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#241916]">
                          Est. {formatINR(product.finalPrice)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[105] flex bg-black/50 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="flex h-full w-[82%] max-w-[320px] flex-col bg-[#FFFDF9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EFE5D7] px-4 py-3.5">
              <Image
                src="/sites/sm/images/sm-jewellers-logo.png"
                alt="S.M. Jewellers"
                width={126}
                height={46}
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F4ECE0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[#F0E6D8]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-5 py-3.5 text-[14px] font-medium text-[#241916] hover:bg-[#F4ECE0] hover:text-[#3A0B16]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
