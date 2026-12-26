import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Star, ExternalLink } from "lucide-react";
import { RoyalCrestLogo } from "./RoyalCrestLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SHOP_INFO, getWhatsAppUrl } from "../data/shopData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#140307] pt-16 pb-10 px-4 sm:px-8 lg:px-14 text-[#F8F1E4]">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#D4AF37]/15">
        <div className="space-y-4">
          <RoyalCrestLogo tone="dark-bg" />
          <p className="max-w-sm text-xs sm:text-sm text-[#D8C9B4]/80 leading-relaxed text-pretty">
            Madurai&apos;s trusted destination for BIS 916 hallmarked gold, certified diamonds,
            fine silverware, bespoke bridal sets, and transparent monthly gold savings schemes.
          </p>
          <a
            href={SHOP_INFO.justdialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF37] hover:text-[#FFF2C6]"
          >
            <Star className="h-3.5 w-3.5 shrink-0 fill-[#D4AF37] text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
            <span>
              <span className="tabular-nums">4.9 / 5</span> Rated on Justdial
            </span>
            <ExternalLink className="h-3 w-3 shrink-0 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
          </a>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
            Collections
          </h3>
          <ul className="space-y-2.5 text-sm text-[#D8C9B4]">
            <li>
              <Link to="/collections?category=gold-necklaces" className="hover:text-[#F6E7B8]">
                Gold Necklaces &amp; Bridal Harams
              </Link>
            </li>
            <li>
              <Link to="/collections?category=bangles" className="hover:text-[#F6E7B8]">
                Gold Bangles &amp; Kadas
              </Link>
            </li>
            <li>
              <Link to="/collections?category=diamonds" className="hover:text-[#F6E7B8]">
                Certified Diamond &amp; Platinum
              </Link>
            </li>
            <li>
              <Link to="/collections?category=silverware" className="hover:text-[#F6E7B8]">
                Pure Silverware &amp; Pooja Sets
              </Link>
            </li>
            <li>
              <Link to="/collections?category=timepieces" className="hover:text-[#F6E7B8]">
                Pendants, Chains &amp; Clocks
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
            Showroom Services
          </h3>
          <ul className="space-y-2.5 text-sm text-[#D8C9B4]">
            <li>
              <Link to="/craftsmanship" className="hover:text-[#F6E7B8]">
                916 HUID Hallmark Assurance
              </Link>
            </li>
            <li>
              <Link to="/craftsmanship" className="hover:text-[#F6E7B8]">
                Custom Bridal Commissions
              </Link>
            </li>
            <li>
              <Link to="/chit-schemes" className="hover:text-[#F6E7B8]">
                Monthly Gold &amp; Silver Chit Funds
              </Link>
            </li>
            <li>
              <Link to="/visit" className="hover:text-[#F6E7B8]">
                Book Private Bridal Viewing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
            Madurai Showroom
          </h3>
          <ul className="space-y-3 text-sm text-[#D8C9B4]">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" strokeWidth={1.5} absoluteStrokeWidth />
              <span className="min-w-0 text-pretty">{SHOP_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <span className="min-w-0 tabular-nums">
                <bdi>{SHOP_INFO.phonePrimary}</bdi> / <bdi>{SHOP_INFO.phoneSecondary}</bdi>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <span className="min-w-0 tabular-nums">{SHOP_INFO.hours}</span>
            </li>
            <li className="pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] hover:text-[#FFF2C6]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>WhatsApp Concierge</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D8C9B4]/60">
        <p className="tabular-nums">&copy; {CURRENT_YEAR} S.M. Jewellers, Madurai. All rights reserved.</p>
        <p className="tracking-widest uppercase text-[#D4AF37]/85 font-medium">
          Gold &bull; Silver &bull; Diamond
        </p>
      </div>
    </footer>
  );
}
