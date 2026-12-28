import fs from "node:fs";
import path from "node:path";
import { METAL_RATES } from "@/data/mybhima";
import { SM_REVIEWS, SM_SHOP_INFO } from "@/data/sm";
import { ALL_GALLERY_ITEMS } from "@/data/sm/gallery";
import type { StoreData, StoreProduct } from "@/types/store";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function buildInitialSeed(): StoreData {
  const products: StoreProduct[] = ALL_GALLERY_ITEMS.map((item) => {
    const wt = Math.max(0.5, Number.parseFloat(item.weight) || 5);
    const rate =
      item.metalGroup === "silver"
        ? METAL_RATES.silver.rate_999
        : item.metalGroup === "diamond"
          ? METAL_RATES.gold.rate_18k
          : METAL_RATES.gold.rate_22k;
    const metalVal = wt * rate;
    const rawMaking =
      Number.parseFloat(String(item.makingCharges).replace(/,/g, "")) || 0;
    const makingPct =
      metalVal > 0 ? Math.min(60, Math.max(8, Math.round((rawMaking / metalVal) * 100))) : 14;

    return {
      id: item.id,
      sku: item.sku,
      name: item.name,
      category: item.galleryCategory,
      categoryLabel: item.galleryCategoryLabel,
      metalGroup: item.metalGroup,
      purity: item.purity || (item.metalGroup === "silver" ? "925 Silver" : "22K 916 BIS Hallmarked"),
      weightGrams: Number(wt.toFixed(2)),
      weightRange: `${wt.toFixed(1)}g`,
      makingPercent: makingPct,
      image: item.image,
      description: item.description,
      badge: item.badge,
      featured: item.sourceTag === "Showroom Signature",
    };
  });

  return {
    updatedAt: new Date().toISOString(),
    rates: {
      date: METAL_RATES.date,
      gold24k: METAL_RATES.gold.rate_24k,
      gold22k: METAL_RATES.gold.rate_22k,
      gold18k: METAL_RATES.gold.rate_18k,
      gold14k: METAL_RATES.gold.rate_14k,
      silver999: METAL_RATES.silver.rate_999,
      silver925: METAL_RATES.silver.rate_925,
      platinum: METAL_RATES.platinum.rate,
      diamondVvs: METAL_RATES.diamond.rate_vvs,
    },
    products,
    heroSlides: [
      {
        id: "temple-bridal",
        eyebrow: "Madurai Heritage · 916 BIS Hallmarked",
        title: "Timeless Temple Bridal Heirlooms",
        subtitle:
          "Hand-crafted Lakshmi Harams, Kemp bridal sets, and antique gold artistry curated on Munichalai Road.",
        ctaText: "Explore Collections",
        image: "/sites/sm/images/temple-lakshmi-haram.jpg",
        href: "/gallery?category=haarams",
      },
      {
        id: "kundan-choker",
        eyebrow: "Bridal Exclusive · Hand-Foiled Polki",
        title: "Royal Kundan & Emerald Craft",
        subtitle:
          "Statement bridal chokers with uncut polki stones and pearl borders, tailored for unforgettable celebrations.",
        ctaText: "View Bridal Range",
        image: "/sites/sm/images/temple-haram.jpg",
        href: "/gallery?category=necklaces",
      },
      {
        id: "certified-diamonds",
        eyebrow: "IGI Certified · VVS-EF Clarity",
        title: "Brilliance Made to Last Forever",
        subtitle:
          "Discover solitaire halo rings, diamond bracelets, and everyday fine gold crafted with laser-inscribed purity.",
        ctaText: "Browse Diamonds",
        image: "/sites/sm/images/ring.jpg",
        href: "/gallery?category=diamonds",
      },
      {
        id: "silver-pooja",
        eyebrow: "925 & 999 Pure Silverware",
        title: "Sacred Silver for Auspicious Homes",
        subtitle:
          "Ceremonial pooja thalis, lamps, and sterling silver gifting ensembles presented in bespoke showroom boxes.",
        ctaText: "Explore Silverware",
        image: "/sites/sm/images/silver-pooja.jpg",
        href: "/gallery?category=silverware",
      },
    ],
    chit: {
      durationMonths: 11,
      bonusPercent: 75,
      presets: [2000, 5000, 10000, 20000, 50000],
    },
    reviews: SM_REVIEWS,
    shopInfo: {
      name: SM_SHOP_INFO.name,
      tagline: SM_SHOP_INFO.tagline,
      locationShort: SM_SHOP_INFO.locationShort,
      address: SM_SHOP_INFO.address,
      phonePrimary: SM_SHOP_INFO.phonePrimary,
      phoneSecondary: SM_SHOP_INFO.phoneSecondary,
      whatsappNumber: SM_SHOP_INFO.whatsappNumber,
      rating: SM_SHOP_INFO.rating,
      reviewSource: SM_SHOP_INFO.reviewSource,
      hours: SM_SHOP_INFO.hours,
      justdialUrl: SM_SHOP_INFO.justdialUrl,
    },
  };
}

export function readStore(): StoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw) as StoreData;
      if (parsed && parsed.rates && Array.isArray(parsed.products)) {
        return parsed;
      }
    }
  } catch {
    // Re-seed if unreadable
  }

  const seeded = buildInitialSeed();
  try {
    writeStore(seeded);
  } catch {
    // Serverless environments (e.g., Vercel) have a read-only filesystem
  }
  return seeded;
}

export function writeStore(next: StoreData): StoreData {
  const payload: StoreData = {
    ...next,
    updatedAt: new Date().toISOString(),
  };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), "utf8");
  fs.renameSync(tempPath, STORE_PATH);
  return payload;
}
