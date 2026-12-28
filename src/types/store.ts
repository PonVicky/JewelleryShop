export type StoreCategorySlug =
  | "chains"
  | "rings"
  | "bangles"
  | "necklaces"
  | "haarams"
  | "drops"
  | "pendants"
  | "diamonds"
  | "silverware";

export type StoreMetalGroup = "gold" | "diamond" | "silver";

export interface StoreRates {
  date: string;
  gold24k: number;
  gold22k: number;
  gold18k: number;
  gold14k: number;
  silver999: number;
  silver925: number;
  platinum: number;
  diamondVvs: number;
}

export interface StoreProduct {
  id: number;
  sku: string;
  name: string;
  category: StoreCategorySlug;
  categoryLabel: string;
  metalGroup: StoreMetalGroup;
  purity: string;
  weightGrams: number;
  weightRange: string;
  makingPercent: number;
  image: string;
  description: string;
  badge: string | null;
  featured: boolean;
}

export interface StoreHeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  image: string;
  href: string;
}

export interface StoreChitConfig {
  durationMonths: number;
  bonusPercent: number;
  presets: number[];
}

export interface StoreReview {
  id: string;
  author: string;
  occasion: string;
  rating: number;
  title: string;
  quote: string;
}

export interface StoreShopInfo {
  name: string;
  tagline: string;
  locationShort: string;
  address: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  rating: string;
  reviewSource: string;
  hours: string;
  justdialUrl: string;
}

export interface StoreData {
  updatedAt: string;
  rates: StoreRates;
  products: StoreProduct[];
  heroSlides: StoreHeroSlide[];
  chit: StoreChitConfig;
  reviews: StoreReview[];
  shopInfo: StoreShopInfo;
}
