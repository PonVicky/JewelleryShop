import { readStore } from "@/lib/store";
import { StoreProvider } from "@/components/sites/sm/StoreContext";
import { CartProvider } from "@/components/sites/mybhima/CartContext";
import { BhimaHeader } from "@/components/sites/mybhima/BhimaHeader";
import { HeroCarousel } from "@/components/sites/mybhima/HeroCarousel";
import { LalithaaCollectionsStrip } from "@/components/sites/mybhima/LalithaaCollectionsStrip";
import { DiscoverAndCategory } from "@/components/sites/mybhima/DiscoverAndCategory";
import { FilterableShowcase } from "@/components/sites/mybhima/FilterableShowcase";
import { EGoldShowcase } from "@/components/sites/mybhima/EGoldShowcase";
import { CustomerLoveBook } from "@/components/sites/mybhima/CustomerLoveBook";
import { CraftsmanshipAndTrust } from "@/components/sites/mybhima/CraftsmanshipAndTrust";
import { BhimaFooter } from "@/components/sites/mybhima/BhimaFooter";
import { ProductQuickViewAndBag } from "@/components/sites/mybhima/ProductQuickView";

export const dynamic = "force-dynamic";

export default function Home() {
  const store = readStore();

  return (
    <StoreProvider initialStore={store}>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#241916]">
          <BhimaHeader />
          <main className="flex-1">
            <HeroCarousel />
            <LalithaaCollectionsStrip />
            <DiscoverAndCategory />
            <FilterableShowcase />
            <EGoldShowcase />
            <CustomerLoveBook />
            <CraftsmanshipAndTrust />
          </main>
          <BhimaFooter />
          <ProductQuickViewAndBag />
        </div>
      </CartProvider>
    </StoreProvider>
  );
}
