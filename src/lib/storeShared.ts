import type { BhimaProduct } from "@/types/mybhima";
import type {
  StoreCategorySlug,
  StoreProduct,
  StoreRates,
  StoreShopInfo,
} from "@/types/store";

export const CATEGORY_OPTIONS: { slug: StoreCategorySlug; label: string }[] = [
  { slug: "chains", label: "Chains" },
  { slug: "rings", label: "Rings" },
  { slug: "bangles", label: "Bangles" },
  { slug: "necklaces", label: "Necklaces" },
  { slug: "haarams", label: "Haarams" },
  { slug: "drops", label: "Drops & Jhumkas" },
  { slug: "pendants", label: "Pendants" },
  { slug: "diamonds", label: "Diamonds" },
  { slug: "silverware", label: "Silverware" },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function getRateForProduct(
  product: Pick<StoreProduct, "metalGroup" | "purity">,
  rates: StoreRates
): number {
  const p = product.purity.toLowerCase();
  if (product.metalGroup === "silver" || p.includes("silver")) {
    return p.includes("925") ? rates.silver925 : rates.silver999;
  }
  if (product.metalGroup === "diamond" || p.includes("18k")) {
    return rates.gold18k;
  }
  if (p.includes("24k")) return rates.gold24k;
  if (p.includes("14k")) return rates.gold14k;
  return rates.gold22k;
}

export function computeStoreProduct(
  product: StoreProduct,
  rates: StoreRates
): BhimaProduct & {
  galleryCategory: StoreCategorySlug;
  galleryCategoryLabel: string;
  metalGroup: StoreProduct["metalGroup"];
  weightRange: string;
  makingPercent: number;
  featured: boolean;
} {
  const ratePerGram = getRateForProduct(product, rates);
  const metalValue = Math.round(product.weightGrams * ratePerGram);
  const makingNum = Math.round(metalValue * (product.makingPercent / 100));
  const subTotal = metalValue + makingNum;
  const gstAmount = Math.round(subTotal * 0.03);
  const grandTotal = subTotal + gstAmount;

  return {
    id: product.id,
    sku: product.sku,
    name: product.name,
    price: grandTotal,
    finalPrice: grandTotal,
    image: product.image,
    description: product.description,
    stockStatus: "In Showroom",
    badge: product.badge,
    purity: product.purity,
    weight: product.weightGrams.toFixed(1),
    metalType: product.metalGroup,
    makingCharges: makingNum.toLocaleString("en-IN"),
    gstAmount,
    gstPercent: 3,
    metalValue,
    metalRate: ratePerGram,
    stoneValue: "0",
    stoneWeight: "0",
    galleryCategory: product.category,
    galleryCategoryLabel: product.categoryLabel,
    metalGroup: product.metalGroup,
    weightRange: product.weightRange,
    makingPercent: product.makingPercent,
    featured: product.featured,
  };
}

export function buildWhatsAppUrl(
  shopInfo: Pick<StoreShopInfo, "whatsappNumber" | "name">,
  message?: string
): string {
  const text =
    message ||
    `Hello ${shopInfo.name}, I would like to enquire about your jewellery collections.`;
  return `https://wa.me/${shopInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
