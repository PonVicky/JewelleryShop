"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  LayoutGrid,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, computeStoreProduct, formatINR } from "@/lib/storeShared";
import {
  GALLERY_CATEGORIES,
  type GalleryCategorySlug,
} from "@/data/sm/gallery";
import { useStore } from "@/components/sites/sm/StoreContext";
import { useCart } from "@/components/sites/mybhima/CartContext";
import { WhatsAppIcon } from "@/components/sites/mybhima/WhatsAppIcon";

type SortMode = "featured" | "price-asc" | "price-desc";
type MetalFilter = "all" | "gold" | "diamond" | "silver";

export function GalleryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, rates, shopInfo } = useStore();
  const { openProduct } = useCart();

  const liveItems = useMemo(
    () => products.map((p) => computeStoreProduct(p, rates)),
    [products, rates]
  );

  const paramCat = (searchParams.get("category") || "all") as GalleryCategorySlug;
  const activeCategory: GalleryCategorySlug = GALLERY_CATEGORIES.some(
    (c) => c.slug === paramCat
  )
    ? paramCat
    : "all";

  const [metalFilter, setMetalFilter] = useState<MetalFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [denseGrid, setDenseGrid] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleCategoryChange = (slug: GalleryCategorySlug) => {
    setLightboxIndex(null);
    const nextUrl = slug === "all" ? "/gallery" : `/gallery?category=${slug}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = liveItems.filter((item) => {
      if (activeCategory !== "all" && item.galleryCategory !== activeCategory) {
        return false;
      }
      if (metalFilter !== "all" && item.metalGroup !== metalFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.galleryCategoryLabel} ${item.purity} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.finalPrice - b.finalPrice);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.finalPrice - a.finalPrice);
    }
    return list;
  }, [liveItems, activeCategory, metalFilter, searchQuery, sortMode]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeCatMeta = GALLERY_CATEGORIES.find((c) => c.slug === activeCategory);
  const lightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] || null : null;

  return (
    <div className="min-h-screen bg-[#FFF7E8]">
      {/* Dark Burgundy Editorial Gallery Hero */}
      <section className="relative overflow-hidden bg-[#1D050B] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <Image
          src="/sites/sm/images/temple-lakshmi-haram.jpg"
          alt="S.M. Jewellers Gallery"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D050B]/95 via-[#2B0710]/80 to-[#1D050B]/90" />

        <div className="relative z-10 mx-auto max-w-[1340px] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6C775]">
              {shopInfo.name} · {shopInfo.locationShort}
            </p>
            <h1 className="mt-2 font-libre text-[30px] sm:text-[42px] lg:text-[48px] font-normal tracking-[0.03em] text-[#FFF9EE] leading-tight">
              {activeCategory === "all"
                ? "Complete Jewellery Gallery"
                : activeCatMeta?.label}
            </h1>
            <p className="mt-2 max-w-[540px] font-sans text-[14px] sm:text-[15px] text-[#F2E7D8]/85">
              {activeCatMeta?.description}
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-[#C69B3A]/45 bg-[#3A0B16]/75 px-5 py-2.5 text-[13px] font-medium text-[#F2DE9A] backdrop-blur-sm w-fit">
            <span className="font-semibold text-white">{filteredItems.length}</span>
            <span>of {liveItems.length} designs shown</span>
          </div>
        </div>
      </section>

      {/* Sticky Category Pill Bar & Controls */}
      <section className="sticky top-[98px] lg:top-[142px] z-[40] border-b border-[#E8DCCA] bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8 py-3 space-y-3">
          {/* Category Pills with Circular Thumbnails */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = cat.slug === activeCategory;
              const count =
                cat.slug === "all"
                  ? liveItems.length
                  : liveItems.filter((i) => i.galleryCategory === cat.slug)
                      .length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border pl-1.5 pr-3.5 py-1 text-[12.5px] font-medium transition cursor-pointer ${
                    active
                      ? "border-[#3A0B16] bg-[#3A0B16] text-[#F2DE9A] shadow-sm"
                      : "border-[#E5D8C8] bg-white text-[#3A2822] hover:border-[#C69B3A]"
                  }`}
                >
                  <span className="relative h-6 w-6 overflow-hidden rounded-full bg-[#F4ECE0] shrink-0">
                    <Image src={cat.thumb} alt="" fill className="object-cover" />
                  </span>
                  <span className="whitespace-nowrap">{cat.label}</span>
                  <span
                    className={`text-[10.5px] tabular-nums ${
                      active ? "text-[#F2DE9A]/80" : "text-[#8A7152]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + Metal Filter + Sort + Grid Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="relative flex-1 min-w-[200px] max-w-[340px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A7152]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gallery pieces..."
                className="w-full rounded-full border border-[#E5D8C8] bg-white py-1.5 pl-9 pr-4 text-[13px] text-[#241916] outline-none focus:border-[#C69B3A]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-[#E5D8C8] bg-white p-0.5 text-[12px]">
                {(["all", "gold", "diamond", "silver"] as MetalFilter[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetalFilter(m)}
                    className={`rounded-full px-3 py-1 font-medium capitalize transition cursor-pointer ${
                      metalFilter === m
                        ? "bg-[#F4ECE0] text-[#3A0B16] font-semibold"
                        : "text-[#6B5B4E] hover:text-[#3A0B16]"
                    }`}
                  >
                    {m === "all" ? "All Metals" : m}
                  </button>
                ))}
              </div>

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort gallery items"
                className="rounded-full border border-[#E5D8C8] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#241916] outline-none focus:border-[#C69B3A] cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <div className="hidden sm:inline-flex rounded-full border border-[#E5D8C8] bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setDenseGrid(false)}
                  aria-label="Comfortable 3-column grid"
                  className={`rounded-full p-1.5 cursor-pointer ${
                    !denseGrid ? "bg-[#3A0B16] text-[#F2DE9A]" : "text-[#6B5B4E]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDenseGrid(true)}
                  aria-label="Compact 4-column grid"
                  className={`rounded-full p-1.5 cursor-pointer ${
                    denseGrid ? "bg-[#3A0B16] text-[#F2DE9A]" : "text-[#6B5B4E]"
                  }`}
                >
                  <Grid2X2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-[#E5D8C8] bg-white p-12 text-center">
            <p className="font-fraunces text-[22px] font-semibold text-[#3A0B16]">
              No matching designs found
            </p>
            <p className="mt-2 text-[14px] text-[#6B5B4E]">
              Try clearing your search filter or exploring another category.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange("all");
                setMetalFilter("all");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-[#3A0B16] px-6 py-2.5 text-[13px] font-semibold text-[#F2DE9A] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              denseGrid ? "lg:grid-cols-4 gap-4" : "lg:grid-cols-3 gap-6"
            }`}
          >
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E8DCCA] bg-white shadow-[0_6px_22px_rgba(58,11,22,0.04)] transition hover:-translate-y-0.5 hover:border-[#C69B3A] hover:shadow-[0_14px_34px_rgba(58,11,22,0.1)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F5EDE0]">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="block h-full w-full cursor-zoom-in"
                    aria-label={`Open full preview of ${item.name}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#3A0B16]/88 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2DE9A] backdrop-blur-sm">
                    {item.galleryCategoryLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label="Zoom image"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#3A0B16] opacity-90 shadow transition hover:bg-white hover:scale-105 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B8882D]">
                    {item.purity} · {item.weight}g
                  </p>
                  <h3 className="mt-1 font-sans text-[15.5px] font-semibold text-[#241916] line-clamp-1">
                    {item.name}
                  </h3>

                  <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[#F2E9DB] mt-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B5B4E]">
                        Est. Price
                      </p>
                      <p className="font-sans text-[18px] font-medium text-[#333333] leading-tight">
                        {formatINR(item.finalPrice)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openProduct(item)}
                        className="rounded-xl border border-[#3A0B16]/30 px-3 py-1.5 text-[11.5px] font-semibold text-[#3A0B16] hover:bg-[#F4ECE0] transition cursor-pointer"
                      >
                        Details
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          shopInfo,
                          `Hello ${shopInfo.name}, I'd like to enquire about *${item.name}* (${item.sku}, ${item.purity}, Est. ${formatINR(item.finalPrice)}).`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`WhatsApp enquiry for ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#25D366] text-white hover:bg-[#1ea952] transition"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Full-Screen Lightbox Viewer */}
      {lightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.name}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  );
                }}
                aria-label="Previous piece"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                aria-label="Next piece"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-12 overflow-hidden rounded-3xl bg-[#1C060B] border border-[#C69B3A]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative md:col-span-7 aspect-square bg-[#120407]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.name}
                fill
                className="object-contain"
              />
            </div>

            <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6C775]">
                  {lightboxItem.galleryCategoryLabel} · {lightboxIndex + 1} /{" "}
                  {filteredItems.length}
                </p>
                <h2 className="mt-2 font-fraunces text-[24px] sm:text-[28px] font-semibold text-[#FFF9EE] leading-snug">
                  {lightboxItem.name}
                </h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#F2E7D8]/80">
                  {lightboxItem.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-[12px]">
                  <div className="rounded-xl border border-[#C69B3A]/30 bg-white/5 p-3">
                    <p className="text-[#E6C775]/80">Purity</p>
                    <p className="mt-0.5 font-semibold text-white">
                      {lightboxItem.purity}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C69B3A]/30 bg-white/5 p-3">
                    <p className="text-[#E6C775]/80">Sample Weight</p>
                    <p className="mt-0.5 font-semibold text-white">
                      {lightboxItem.weight} g
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[11px] uppercase tracking-wider text-[#E6C775]/80">
                  Indicative Price (Incl. 3% GST)
                </p>
                <p className="font-sans text-[30px] font-semibold text-[#FFF9EE]">
                  {formatINR(lightboxItem.finalPrice)}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    shopInfo,
                    `Hello ${shopInfo.name}, I'd like to enquire about *${lightboxItem.name}* (${lightboxItem.sku}, ${lightboxItem.purity}, Est. ${formatINR(lightboxItem.finalPrice)}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-[13.5px] font-semibold text-white hover:bg-[#1ea952] transition"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const item = lightboxItem;
                    setLightboxIndex(null);
                    openProduct(item);
                  }}
                  className="w-full rounded-full border border-[#C69B3A]/55 py-2.5 text-[12.5px] font-semibold text-[#F2DE9A] hover:bg-white/10 transition cursor-pointer"
                >
                  View Price Breakdown
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
