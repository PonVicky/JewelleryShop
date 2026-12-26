import { useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles, X, Phone, MapPin } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  SHOP_INFO,
  getWhatsAppUrl,
} from "../data/shopData";
import { SplitText } from "../components/SplitText";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { SIGNATURE_EASE } from "../utils/math";

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCat = (searchParams.get("category") as CategoryId) || "all";
  const activeCategory: CategoryId = CATEGORIES.some((c) => c.id === paramCat) ? paramCat : "all";

  const selectedProduct = useMemo(() => {
    const itemId = searchParams.get("item");
    return itemId ? (PRODUCTS.find((p) => p.id === itemId) ?? null) : null;
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleFilter = (cat: CategoryId) => {
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const openModal = (itemId: string) => {
    const next = new URLSearchParams(searchParams);
    next.set("item", itemId);
    setSearchParams(next);
  };

  const closeModal = () => {
    if (searchParams.has("item")) {
      const next = new URLSearchParams(searchParams);
      next.delete("item");
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 sm:px-8 lg:px-14 bg-burgundy-radial text-[#F8F1E4]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D4AF37]">
            S.M. Jewellers Catalog
          </span>
          <SplitText
            as="h1"
            mode="char"
            immediate
            text="Fine Collections"
            className="mt-2 font-display uppercase text-3xl min-[400px]:text-4xl sm:text-6xl font-bold leading-[1.1] tracking-[0.1em] sm:tracking-[0.12em] text-gold-gradient"
          />
          <SplitText
            as="p"
            mode="word"
            immediate
            delay={0.25}
            text="Explore hallmarked 22K gold bridal sets, temple harams, certified diamonds, sterling silverware, and daily fine chains curated at our Madurai showroom."
            className="mt-4 max-w-lg text-sm sm:text-base text-[#D8C9B4] leading-relaxed text-pretty"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleFilter(cat.id)}
                className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "text-[#1A0307] font-semibold"
                    : "border border-[#D4AF37]/30 bg-[#2B0710]/70 text-[#D8C9B4] hover:border-[#D4AF37]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="collectionFilterPill"
                    transition={{ duration: 0.45, ease: SIGNATURE_EASE }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2DE9A]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, delay: (idx % 3) * 0.06, ease: SIGNATURE_EASE }}
                onClick={() => openModal(item.id)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2B0710] to-[#1A0308] shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#D4AF37]/65"
              >
                <div className="relative aspect-square overflow-hidden bg-[#130206]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0308] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3.5 start-3.5 rounded-full border border-[#D4AF37]/40 bg-[#1B0308]/92 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6E7B8]">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
                    <span className="min-w-0 truncate">{item.purity}</span>
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl font-semibold leading-[1.2] text-[#F8F1E4] group-hover:text-[#F6E7B8] transition-colors text-balance">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#D8C9B4]/85 line-clamp-2 leading-relaxed text-pretty">
                    {item.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3 text-xs text-[#D8C9B4]">
                    <span className="min-w-0 font-medium tabular-nums">{item.weightRange}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[#D4AF37] font-semibold">
                      <span>Inspect Details</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                        strokeWidth={2}
                        absoluteStrokeWidth
                      />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.45, ease: SIGNATURE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl border border-[#D4AF37]/45 bg-[#23050C] grid grid-cols-1 md:grid-cols-2 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={closeModal}
                className="absolute top-4 end-4 z-10 rounded-full border border-[#D4AF37]/45 bg-[#180307]/85 p-2 text-[#F6E7B8] hover:bg-[#D4AF37] hover:text-[#1A0307]"
              >
                <X className="h-4 w-4" strokeWidth={2} absoluteStrokeWidth />
              </button>

              <div className="aspect-[4/3] md:aspect-square bg-[#130206]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
                    <span>{selectedProduct.categoryLabel}</span>
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.15] text-[#F8F1E4] text-balance">
                    {selectedProduct.name}
                  </h2>
                  <p className="max-w-md text-sm text-[#D8C9B4] leading-relaxed text-pretty">
                    {selectedProduct.description}
                  </p>

                  <div className="space-y-2.5 pt-3 border-t border-[#D4AF37]/15 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="shrink-0 text-[#D8C9B4]/70">Purity Standard</span>
                      <span className="min-w-0 text-end text-[#F6E7B8] font-semibold">
                        {selectedProduct.purity}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="shrink-0 text-[#D8C9B4]/70">Weight Range</span>
                      <span className="min-w-0 text-end text-[#F8F1E4] font-semibold tabular-nums">
                        {selectedProduct.weightRange}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="shrink-0 text-[#D8C9B4]/70">Craftsmanship</span>
                      <span className="min-w-0 text-end text-[#F8F1E4] font-medium text-pretty">
                        {selectedProduct.craftNote}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={getWhatsAppUrl(
                      `Hello S.M. Jewellers, I'm interested in "${selectedProduct.name}" (${selectedProduct.purity}, ${selectedProduct.weightRange}). Could you share today's price and availability?`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2DE9A] ps-5 pe-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307] transition hover:brightness-105"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#2F0812] ps-5 pe-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6E7B8] hover:bg-[#410B19]"
                  >
                    <Phone className="h-4 w-4 shrink-0" strokeWidth={2} absoluteStrokeWidth />
                    <span>Call Showroom</span>
                  </a>
                  <Link
                    to="/visit"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 bg-transparent ps-5 pe-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#D8C9B4] hover:border-[#D4AF37]/60 hover:text-[#F6E7B8]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
                    <span>Try In-Person at Munichalai Rd</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
