import { METAL_RATES } from "@/data/mybhima";
import type { BhimaProduct } from "@/types/mybhima";

export const SM_SHOP_INFO = {
  name: "S.M. JEWELLERS",
  shortName: "S.M.",
  tagline: "Gold  |  Silver  |  Diamond",
  locationShort: "Lakshmipuram, Madurai",
  address:
    "No. 164, Munichalai Road, Near New Arun Hospital, Lakshmipuram, Madurai, Tamil Nadu – 625001",
  phonePrimary: "+91 99525 30272",
  phoneSecondary: "+91 452 498 3272",
  whatsappNumber: "919952530272",
  rating: "4.9",
  reviewSource: "Justdial Verified Showroom",
  hours: "Open Daily: 9:30 AM – 9:00 PM",
  justdialUrl:
    "https://www.justdial.com/Madurai/Sm-Jewellers-Near-By-New-Arun-Hospital-Lakshmipuram/0452PX452-X452-171203131028-Z1Z6_BZDET",
  services: [
    "916 BIS Hallmarked Gold",
    "Certified Diamond & Platinum",
    "Pure Silverware & Pooja Articles",
    "Custom Bridal Commissions",
    "Gold & Silver Investment Chit Funds",
    "Luxury Showroom Timepieces & Clocks",
  ],
};

export function getWhatsAppUrl(
  message = "Hello S.M. Jewellers, I would like to enquire about your jewellery collections."
): string {
  return `https://wa.me/${SM_SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface SMProductExtended extends BhimaProduct {
  categoryKey:
    | "gold-necklaces"
    | "earrings"
    | "bangles"
    | "diamonds"
    | "silverware"
    | "timepieces";
  categoryLabel: string;
  weightRange: string;
  priceIndicator: string;
  craftNote: string;
  featured?: boolean;
}

function buildProduct(
  idx: number,
  params: {
    sku: string;
    name: string;
    categoryKey: SMProductExtended["categoryKey"];
    categoryLabel: string;
    purity: string;
    weightGrams: number;
    weightRange: string;
    metalType: "gold" | "silver" | "diamond";
    ratePerGram: number;
    makingPercent: number;
    priceIndicator: string;
    image: string;
    description: string;
    craftNote: string;
    badge?: string | null;
    featured?: boolean;
  }
): SMProductExtended {
  const metalValue = Math.round(params.weightGrams * params.ratePerGram);
  const makingNum = Math.round(metalValue * params.makingPercent);
  const subTotal = metalValue + makingNum;
  const gstAmount = Math.round(subTotal * 0.03);
  const grandTotal = subTotal + gstAmount;

  return {
    id: 9001 + idx,
    sku: params.sku,
    name: params.name,
    price: grandTotal,
    finalPrice: grandTotal,
    image: params.image,
    description: params.description,
    stockStatus: "In Showroom",
    badge: params.badge ?? (params.featured ? "FEATURED" : null),
    purity: params.purity,
    weight: params.weightGrams.toFixed(1),
    metalType: params.metalType,
    makingCharges: makingNum.toLocaleString("en-IN"),
    gstAmount,
    gstPercent: 3,
    metalValue,
    metalRate: params.ratePerGram,
    stoneValue: "0",
    stoneWeight: "0",
    categoryKey: params.categoryKey,
    categoryLabel: params.categoryLabel,
    weightRange: params.weightRange,
    priceIndicator: params.priceIndicator,
    craftNote: params.craftNote,
    featured: params.featured,
  };
}

const RATE_22K = METAL_RATES.gold.rate_22k;
const RATE_18K = METAL_RATES.gold.rate_18k;
const RATE_SILVER = METAL_RATES.silver.rate_999;

export const SM_PRODUCTS: SMProductExtended[] = [
  buildProduct(0, {
    sku: "SM-TH-001",
    name: "Madurai Heritage Temple Haram",
    categoryKey: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: 48,
    weightRange: "48g – 72g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.14,
    priceIndicator: "Made to Order & In-Showroom",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
    description:
      "Multi-tiered South Indian temple bridal haram adorned with ruby kemp motifs, pearl drops, and antique gold artistry.",
    craftNote: "Traditional Nakshi chiseling by master Madurai goldsmiths",
    badge: "SIGNATURE",
    featured: true,
  }),
  buildProduct(1, {
    sku: "SM-KC-002",
    name: "Royal Kundan & Emerald Bridal Choker",
    categoryKey: "gold-necklaces",
    categoryLabel: "Gold Bridal & Heritage",
    purity: "22K 916 Gold | Uncut Polki",
    weightGrams: 42,
    weightRange: "42g – 65g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.16,
    priceIndicator: "Showroom Exclusive",
    image: "/sites/sm/images/temple-haram.jpg",
    description:
      "Heirloom Kundan collar set with uncut polki stones, hand-strung pearl borders, and a dramatic emerald drop centerpiece.",
    craftNote: "Hand-foiled 24K kundan setting with Meenakari reverse detail",
    badge: "BRIDAL",
    featured: true,
  }),
  buildProduct(2, {
    sku: "SM-BC-003",
    name: "Regal Filigree Bridal Collar Set",
    categoryKey: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: 36,
    weightRange: "36g – 54g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.14,
    priceIndicator: "Available at Munichalai Showroom",
    image: "/sites/sm/images/pexels-bridal.jpg",
    description:
      "Traditional bridal gold choker paired with matching drop earrings, maang tikka, and bridal kadas presented on velvet.",
    craftNote: "Fine wire-filigree lattice with pearl-drop tassels",
    featured: true,
  }),
  buildProduct(3, {
    sku: "SM-JH-004",
    name: "Antique Filigree Pearl Gold Jhumkas",
    categoryKey: "earrings",
    categoryLabel: "Earrings & Jhumkas",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: 14,
    weightRange: "14g – 24g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.12,
    priceIndicator: "In-Showroom Collection",
    image: "/sites/sm/images/pexels-jhumka.jpg",
    description:
      "Classic South Indian antique bell-shaped jhumkas adorned with hand-strung pearl clusters and ornate gold filigree.",
    craftNote: "Balanced ear-weight engineering for festive & bridal comfort",
    badge: "NEW",
    featured: true,
  }),
  buildProduct(4, {
    sku: "SM-DR-005",
    name: "VVS Halo Solitaire Diamond Ring",
    categoryKey: "diamonds",
    categoryLabel: "Certified Diamond",
    purity: "18K Rose & White Gold | VVS-EF",
    weightGrams: 4.5,
    weightRange: "4.5g – 7.2g",
    metalType: "diamond",
    ratePerGram: RATE_18K,
    makingPercent: 0.45,
    priceIndicator: "IGI Certified",
    image: "/sites/sm/images/ring.jpg",
    description:
      "Brilliant-cut certified diamond framed in a micro-pave halo and split cathedral shank, tailored for engagements and milestones.",
    craftNote: "Laser-inscribed diamond certification with lifetime upgrade",
    badge: "IGI CERT",
    featured: true,
  }),
  buildProduct(5, {
    sku: "SM-KB-006",
    name: "Traditional Festive Stone-Studded Bangles",
    categoryKey: "bangles",
    categoryLabel: "Bangles & Kadas",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: 28,
    weightRange: "28g – 44g (Pair)",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.12,
    priceIndicator: "Custom Sizing Available",
    image: "/sites/sm/images/gold-bangles-stack.jpg",
    description:
      "Artisanal South Indian bangles set with vibrant festive stones and classic gold beading, crafted for bridal trousseaus.",
    craftNote: "Hand-set bezel stonework with smooth inner comfort band",
    featured: true,
  }),
  buildProduct(6, {
    sku: "SM-SP-007",
    name: "Pure Silver Pooja Thali & Diya Ensemble",
    categoryKey: "silverware",
    categoryLabel: "Silverware & Articles",
    purity: "925 & 999 Fine Silver",
    weightGrams: 350,
    weightRange: "350g – 900g",
    metalType: "silver",
    ratePerGram: RATE_SILVER,
    makingPercent: 0.25,
    priceIndicator: "Gift Box Included",
    image: "/sites/sm/images/silver-pooja.jpg",
    description:
      "Ceremonial sterling silver thali set accompanied by an ornate diya lamp and traditional kalash for auspicious occasions and gifting.",
    craftNote: "Hand-hammered finish with anti-tarnish lacquer protection",
    badge: "GIFTING",
    featured: true,
  }),
  buildProduct(7, {
    sku: "SM-DB-008",
    name: "Paisley Pave Diamond Bracelet",
    categoryKey: "bangles",
    categoryLabel: "Bangles & Bracelets",
    purity: "18K Gold | Natural Diamonds",
    weightGrams: 14,
    weightRange: "14g – 19g",
    metalType: "diamond",
    ratePerGram: RATE_18K,
    makingPercent: 0.35,
    priceIndicator: "Certified Fine Jewellery",
    image: "/sites/sm/images/bangle.jpg",
    description:
      "Delicate interlocking paisley motifs encrusted with precision-set diamonds for contemporary bridal and festive styling.",
    craftNote: "Micro-prong setting crafted for maximum light dispersion",
  }),
  buildProduct(8, {
    sku: "SM-PC-009",
    name: "Layered Crescent & Gemstone Pendant",
    categoryKey: "timepieces",
    categoryLabel: "Pendants & Chains",
    purity: "22K / 18K Hallmarked Gold",
    weightGrams: 6,
    weightRange: "6g – 14g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.14,
    priceIndicator: "Everyday Luxury",
    image: "/sites/sm/images/necklace.jpg",
    description:
      "Modern everyday gold chains paired with celestial crescent and faceted gemstone pendants for effortless daily elegance.",
    craftNote: "Italian-inspired diamond-cut links with secure lobster clasp",
  }),
  buildProduct(9, {
    sku: "SM-MS-010",
    name: "Contemporary Gold & Black-Bead Mangalsutra",
    categoryKey: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: 10,
    weightRange: "10g – 18g",
    metalType: "gold",
    ratePerGram: RATE_22K,
    makingPercent: 0.12,
    priceIndicator: "In-Showroom Collection",
    image: "/sites/sm/images/mangalsutra.jpg",
    description:
      "Minimalist sacred mangalsutra featuring fine box-link gold chains, onyx beads, and a sculpted gold bell drop.",
    craftNote: "Seamless daily-wear silhouette blending tradition and grace",
  }),
  buildProduct(10, {
    sku: "SM-SB-011",
    name: "Handcrafted Sterling Silver Kada Stack",
    categoryKey: "silverware",
    categoryLabel: "Silverware & Articles",
    purity: "925 Sterling Silver",
    weightGrams: 45,
    weightRange: "45g – 85g",
    metalType: "silver",
    ratePerGram: RATE_SILVER,
    makingPercent: 0.3,
    priceIndicator: "Everyday & Festive",
    image: "/sites/sm/images/silver-bangles.jpg",
    description:
      "Multi-textured sterling silver bangles ranging from mirror-sleek bands to twisted rope and beaded artisan borders.",
    craftNote: "Hallmarked 925 silver crafted for lasting brilliance",
  }),
  buildProduct(11, {
    sku: "SM-PS-012",
    name: "Lustrous Pearl & Diamond Clasp Necklace",
    categoryKey: "diamonds",
    categoryLabel: "Certified Diamond",
    purity: "18K White Gold & Natural Pearls",
    weightGrams: 24,
    weightRange: "24g – 32g",
    metalType: "diamond",
    ratePerGram: RATE_18K,
    makingPercent: 0.3,
    priceIndicator: "Bespoke Presentation Box",
    image: "/sites/sm/images/bridal-gold.jpg",
    description:
      "Hand-knotted lustrous pearl strand anchored by a sculpted diamond floral rosette clasp, ideal for receptions and heirlooms.",
    craftNote: "Double-silk knotting between each matched pearl",
  }),
];

export interface SMReview {
  id: string;
  author: string;
  occasion: string;
  rating: number;
  title: string;
  quote: string;
}

export const SM_REVIEWS: SMReview[] = [
  {
    id: "rev-1",
    author: "Karthikeyan R.",
    occasion: "Bridal Necklace & Jhumka Purchase",
    rating: 5,
    title: "Transparent & Grand",
    quote:
      "Outstanding collection near New Arun Hospital on Munichalai Road. The staff patiently showed dozens of 916 temple designs with completely transparent weight and making charges.",
  },
  {
    id: "rev-2",
    author: "Meenakshi S.",
    occasion: "Gold Savings Chit & Custom Bangles",
    rating: 5,
    title: "Trusted Chit Plan",
    quote:
      "We completed our 11-month gold chit scheme smoothly and redeemed it for custom Kemp gold kadas. Genuine craftsmanship and warm hospitality.",
  },
  {
    id: "rev-3",
    author: "Aravindhan V.",
    occasion: "Silver Pooja Articles & Diamond Ring",
    rating: 5,
    title: "Immaculate Finish",
    quote:
      "One of the most trustworthy showrooms in Lakshmipuram. Bought a certified diamond ring and pure silver pooja set—immaculate finish and fair pricing.",
  },
];

export const SM_HERITAGE_CHAPTERS = [
  {
    step: "01",
    eyebrow: "Chapter I — Certified Purity",
    title: "Every Gram Verified with 916 BIS HUID Hallmarking",
    description:
      "At S.M. Jewellers on Munichalai Road, purity is non-negotiable. Every gold ornament carries transparent BIS 916 HUID verification and clear caratage billing.",
    highlight: "100% HUID Hallmarked Gold & Transparent Billing",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
  },
  {
    step: "02",
    eyebrow: "Chapter II — Madurai Bridal Craft",
    title: "Temple Heirlooms & Contemporary Chokers",
    description:
      "From ornate Lakshmi Harams and Kemp bridal sets to featherlight daily chains, our showcases curate artistry rooted in Madurai's timeless goldsmith heritage.",
    highlight: "Custom Bridal Trousseau Consultations",
    image: "/sites/sm/images/temple-haram.jpg",
  },
  {
    step: "03",
    eyebrow: "Chapter III — Diamonds & Silverware",
    title: "VVS Diamonds, Platinum & Ceremonial Silver",
    description:
      "Discover certified solitaire rings, platinum bands, sterling silver pooja thalis, anklets, and showroom timepieces under one trusted Lakshmipuram roof.",
    highlight: "IGI Certified Diamonds & 925/999 Pure Silver",
    image: "/sites/sm/images/silver-pooja.jpg",
  },
  {
    step: "04",
    eyebrow: "Chapter IV — Smart Gold Savings",
    title: "Flexible Monthly Chit Schemes & Custom Orders",
    description:
      "Plan future family weddings effortlessly through our transparent gold and silver chit investment schemes, or commission a bespoke heirloom from your own sketch.",
    highlight: "4.9-Star Rated Trust in Lakshmipuram, Madurai",
    image: "/sites/sm/images/ring.jpg",
  },
];
