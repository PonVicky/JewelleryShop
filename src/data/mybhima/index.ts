import rawProducts from "./raw-products.json";
import rawRates from "./raw-rates.json";
import type { BhimaMetalRates, BhimaProduct } from "@/types/mybhima";

export const ALL_PRODUCTS = rawProducts as BhimaProduct[];
export const METAL_RATES = rawRates as BhimaMetalRates;

export function getProductById(id: number): BhimaProduct | undefined {
  return ALL_PRODUCTS.find((product) => product.id === id);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
