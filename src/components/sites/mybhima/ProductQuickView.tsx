"use client";

import Image from "next/image";
import { Phone, ShieldCheck, X } from "lucide-react";
import { buildWhatsAppUrl, formatINR } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { useCart } from "./CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ProductQuickViewAndBag() {
  const { shopInfo } = useStore();
  const { selectedProduct, closeProduct } = useCart();

  if (!selectedProduct) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onClick={closeProduct}
      role="dialog"
      aria-modal="true"
      aria-label={selectedProduct.name}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-2xl border border-[#E5D8C8] animate-bhima-fade-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeProduct}
          aria-label="Close product preview"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#241916] shadow hover:bg-[#F4ECE0] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square bg-[#F4ECE0]">
            <Image
              src={selectedProduct.image}
              alt={selectedProduct.name}
              fill
              className="object-cover"
            />
            {selectedProduct.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-[#3A0B16] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#F2DE9A]">
                {selectedProduct.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8882D]">
              Ref: {selectedProduct.sku}
            </p>
            <h3 className="mt-1.5 font-fraunces text-[22px] sm:text-[26px] font-semibold leading-snug text-[#241916]">
              {selectedProduct.name}
            </h3>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-[26px] font-semibold text-[#3A0B16]">
                Est. {formatINR(selectedProduct.finalPrice)}
              </span>
              <span className="text-xs text-[#6B5B4E]">Incl. 3% GST</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProduct.purity && (
                <span className="rounded-full border border-[#E6D3A7] bg-[#FBF8F3] px-3 py-1 text-xs font-medium text-[#241916]">
                  {selectedProduct.purity}
                </span>
              )}
              {selectedProduct.weight && (
                <span className="rounded-full border border-[#E6D3A7] bg-[#FBF8F3] px-3 py-1 text-xs font-medium text-[#241916]">
                  Sample Wt: {selectedProduct.weight} g
                </span>
              )}
            </div>

            <p className="mt-4 text-[13px] leading-relaxed text-[#6B5B4E]">
              {selectedProduct.description}
            </p>

            {/* Transparent Price Breakdown */}
            <div className="mt-5 rounded-2xl border border-[#E5D8C8] bg-[#FBF8F3] p-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#3A0B16] mb-2.5">
                Indicative Price Breakdown
              </h4>
              <dl className="space-y-1.5 text-[12px] text-[#6B5B4E]">
                <div className="flex justify-between">
                  <dt>
                    Metal Value ({selectedProduct.weight}g @ ₹
                    {selectedProduct.metalRate.toLocaleString("en-IN")}/g)
                  </dt>
                  <dd className="font-medium text-[#241916]">
                    {formatINR(selectedProduct.metalValue)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Making / Craft Charges</dt>
                  <dd className="font-medium text-[#241916]">
                    ₹ {selectedProduct.makingCharges}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>GST ({selectedProduct.gstPercent}%)</dt>
                  <dd className="font-medium text-[#241916]">
                    {formatINR(selectedProduct.gstAmount)}
                  </dd>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#E5D8C8] pt-2 text-[13px] font-semibold text-[#3A0B16]">
                  <dt>Estimated Total</dt>
                  <dd>{formatINR(selectedProduct.finalPrice)}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(
                  shopInfo,
                  `Hello ${shopInfo.name}, I would like to enquire about:\n*${selectedProduct.name}* (${selectedProduct.sku})\nPurity: ${selectedProduct.purity}\nEst. Price: ${formatINR(selectedProduct.finalPrice)}`
                )}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ea952]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${shopInfo.phonePrimary.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#3A0B16] px-5 py-3 text-sm font-semibold text-[#3A0B16] transition hover:bg-[#F4ECE0]"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-[#6B5B4E]">
              <ShieldCheck className="h-4 w-4 text-[#B8882D] shrink-0" />
              <span>916 BIS HUID Hallmarked · {shopInfo.locationShort}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
