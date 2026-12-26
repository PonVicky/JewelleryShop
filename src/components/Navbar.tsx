import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { RoyalCrestLogo } from "./RoyalCrestLogo";
import { SHOP_INFO } from "../data/shopData";
import { SIGNATURE_EASE } from "../utils/math";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "Craftsmanship", to: "/craftsmanship" },
  { label: "Gold Chit", to: "/chit-schemes" },
  { label: "Visit Us", to: "/visit" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isHomeHero
          ? "bg-gradient-to-b from-black/65 to-transparent py-4"
          : "bg-[#1D040A]/96 border-b border-[#D4AF37]/25 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        <Link to="/" aria-label="S.M. Jewellers Home" className="min-w-0">
          <RoyalCrestLogo compact={!isHomeHero} tone="dark-bg" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative whitespace-nowrap text-xs uppercase tracking-[0.22em] font-medium transition-colors ${
                  active ? "text-[#F6E7B8]" : "text-[#D8C9B4]/85 hover:text-[#F6E7B8]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ duration: 0.45, ease: SIGNATURE_EASE }}
                    className="absolute -bottom-1.5 inset-x-0 h-[1.5px] bg-[#D4AF37]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#2B0710]/85 ps-3.5 pe-4 py-2 text-xs font-medium tracking-wider text-[#F6E7B8] transition hover:border-[#D4AF37] hover:bg-[#3F0B18] whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
            <bdi className="tabular-nums">{SHOP_INFO.phonePrimary}</bdi>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden shrink-0 rounded-full border border-[#D4AF37]/40 bg-[#26060E]/85 p-2.5 text-[#F6E7B8]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={2} absoluteStrokeWidth />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2} absoluteStrokeWidth />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: SIGNATURE_EASE }}
            className="lg:hidden mx-4 mt-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#D4AF37]/30 bg-[#22050B]/96 p-5 backdrop-blur-xl shadow-2xl"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm uppercase tracking-[0.2em] font-medium ${
                    pathname === item.to
                      ? "bg-[#D4AF37]/15 text-[#F6E7B8]"
                      : "text-[#D8C9B4] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`tel:${SHOP_INFO.phonePrimary.replace(/\s+/g, "")}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C260] ps-4 pe-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1A0307]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2} absoluteStrokeWidth />
                <span>
                  Call <bdi className="tabular-nums">{SHOP_INFO.phonePrimary}</bdi>
                </span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
