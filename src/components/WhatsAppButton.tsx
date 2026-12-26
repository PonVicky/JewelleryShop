import { getWhatsAppUrl } from "../data/shopData";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with S.M. Jewellers"
      className="fixed bottom-5 end-5 z-[60] inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#1B0308]/95 p-3.5 sm:ps-4 sm:pe-[18px] sm:py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6E7B8] shadow-[0_14px_38px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-[#320712] hover:scale-[1.03]"
    >
      <WhatsAppIcon className="h-5 w-5 sm:h-4 sm:w-4 shrink-0 text-[#25D366]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
