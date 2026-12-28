import { Suspense } from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { StoreProvider } from "@/components/sites/sm/StoreContext";
import { CartProvider } from "@/components/sites/mybhima/CartContext";
import { BhimaHeader } from "@/components/sites/mybhima/BhimaHeader";
import { BhimaFooter } from "@/components/sites/mybhima/BhimaFooter";
import { ProductQuickViewAndBag } from "@/components/sites/mybhima/ProductQuickView";
import { GalleryClient } from "@/components/sites/sm/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jewellery Gallery | S.M. Jewellers – Lakshmipuram, Madurai",
  description:
    "Browse the complete S.M. Jewellers gallery: temple harams, gold chains, bridal necklaces, rings, bangles, drops, certified diamonds, and pure silverware.",
};

export default function GalleryPage() {
  const store = readStore();

  return (
    <StoreProvider initialStore={store}>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[#FFF7E8] text-[#241916]">
          <BhimaHeader />
          <main className="flex-1">
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#6B5B4E]">
                  Loading S.M. Jewellers gallery...
                </div>
              }
            >
              <GalleryClient />
            </Suspense>
          </main>
          <BhimaFooter />
          <ProductQuickViewAndBag />
        </div>
      </CartProvider>
    </StoreProvider>
  );
}
