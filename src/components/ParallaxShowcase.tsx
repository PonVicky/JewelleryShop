import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PRODUCTS, type JewelleryProduct } from "../data/shopData";

function ShowcaseCard({ product }: { product: JewelleryProduct }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2B0710] to-[#1A0308] shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#D4AF37]/60">
      <div className="relative aspect-[4/4.2] overflow-hidden bg-[#130206]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10 transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0308] via-transparent to-black/20 opacity-85" />
        <span className="absolute top-3.5 start-3.5 rounded-full border border-[#D4AF37]/40 bg-[#1B0308]/92 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6E7B8]">
          {product.categoryLabel}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
          <span className="min-w-0 truncate">{product.purity}</span>
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-semibold leading-[1.2] text-[#F8F1E4] group-hover:text-[#F6E7B8] transition-colors text-balance">
          {product.name}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-[#D8C9B4]/85 line-clamp-2 leading-relaxed text-pretty">
          {product.description}
        </p>

        <div className="mt-4 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3 text-xs text-[#D8C9B4]">
          <span className="min-w-0 font-medium tabular-nums">Approx. {product.weightRange}</span>
          <Link
            to={`/collections?category=${product.category}&item=${product.id}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-[#D4AF37] font-semibold hover:text-[#FFF2C6]"
          >
            <span>View Piece</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              strokeWidth={2}
              absoluteStrokeWidth
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean, level Signature Creations grid (static aligned cards without staggered vertical displacement).
 */
export function ParallaxShowcase() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-burgundy-radial">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D4AF37]">
              Curated From Munichalai Showroom
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold text-[#F8F1E4] leading-[1.12] tracking-[-0.015em] text-balance">
              Signature Gold, Diamond &amp; Silver Creations
            </h2>
          </div>

          <Link
            to="/collections"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#D4AF37]/50 bg-[#2C0710]/80 ps-6 pe-[22px] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6E7B8] transition hover:bg-[#D4AF37] hover:text-[#1A0307] shrink-0"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {featured.map((product) => (
            <ShowcaseCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
