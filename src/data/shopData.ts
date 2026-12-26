export type CategoryId =
  | "all"
  | "gold-necklaces"
  | "earrings"
  | "bangles"
  | "diamonds"
  | "silverware"
  | "timepieces";

export interface JewelleryProduct {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  categoryLabel: string;
  purity: string;
  weightRange: string;
  priceIndicator: string;
  image: string;
  description: string;
  craftNote: string;
  featured?: boolean;
}

export interface HeritageChapter {
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
}

export interface ReviewHighlight {
  id: string;
  author: string;
  occasion: string;
  rating: number;
  quote: string;
}

export const SHOP_INFO = {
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
  message = "Hello S.M. Jewellers, I would like to enquire about your jewellery collections.",
) {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Collections" },
  { id: "gold-necklaces", label: "Gold Necklaces & Bridal" },
  { id: "earrings", label: "Earrings & Jhumkas" },
  { id: "bangles", label: "Bangles & Bracelets" },
  { id: "diamonds", label: "Diamond & Platinum" },
  { id: "silverware", label: "Silverware & Articles" },
  { id: "timepieces", label: "Pendants & Chains" },
];

export const PRODUCTS: JewelleryProduct[] = [
  {
    id: "temple-lakshmi-haram",
    name: "Madurai Heritage Temple Haram",
    category: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightRange: "48g – 72g",
    priceIndicator: "Made to Order & In-Showroom",
    image: "/images/temple-lakshmi-haram.jpg",
    description:
      "Multi-tiered South Indian temple bridal haram adorned with ruby kemp motifs, pearl drops, and antique gold artistry.",
    craftNote: "Traditional Nakshi chiseling by master Madurai goldsmiths",
    featured: true,
  },
  {
    id: "royal-kundan-choker",
    name: "Royal Kundan & Emerald Bridal Choker",
    category: "gold-necklaces",
    categoryLabel: "Gold Bridal & Heritage",
    purity: "22K 916 Gold | Uncut Polki & Pearls",
    weightRange: "42g – 65g",
    priceIndicator: "Showroom Exclusive",
    image: "/images/temple-haram.jpg",
    description:
      "Heirloom Kundan collar set with uncut polki stones, hand-strung pearl borders, and a dramatic emerald drop centerpiece.",
    craftNote: "Hand-foiled 24K kundan setting with Meenakari reverse detail",
    featured: true,
  },
  {
    id: "royal-bridal-necklace-set",
    name: "Regal Filigree Bridal Collar Set",
    category: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightRange: "36g – 54g",
    priceIndicator: "Available at Munichalai Showroom",
    image: "/images/pexels-bridal.jpg",
    description:
      "Traditional bridal gold choker paired with matching drop earrings, maang tikka, and bridal kadas presented on velvet.",
    craftNote: "Fine wire-filigree lattice with pearl-drop tassels",
    featured: true,
  },
  {
    id: "antique-pearl-jhumka",
    name: "Antique Filigree Pearl Gold Jhumkas",
    category: "earrings",
    categoryLabel: "Earrings & Jhumkas",
    purity: "22K 916 BIS Hallmarked",
    weightRange: "14g – 24g",
    priceIndicator: "In-Showroom Collection",
    image: "/images/pexels-jhumka.jpg",
    description:
      "Classic South Indian antique bell-shaped jhumkas adorned with hand-strung pearl clusters and ornate gold filigree.",
    craftNote: "Balanced ear-weight engineering for festive & bridal comfort",
    featured: true,
  },
  {
    id: "solitaire-halo-ring",
    name: "VVS Halo Solitaire Diamond Ring",
    category: "diamonds",
    categoryLabel: "Certified Diamond",
    purity: "18K Rose & White Gold | VVS-EF",
    weightRange: "4.5g – 7.2g",
    priceIndicator: "IGI Certified",
    image: "/images/ring.jpg",
    description:
      "Brilliant-cut certified diamond framed in a micro-pave halo and split cathedral shank, tailored for engagements and milestones.",
    craftNote: "Laser-inscribed diamond certification with lifetime upgrade",
    featured: true,
  },
  {
    id: "engraved-kemp-bangles",
    name: "Traditional Festive Stone-Studded Bangles",
    category: "bangles",
    categoryLabel: "Bangles & Kadas",
    purity: "22K 916 BIS Hallmarked",
    weightRange: "28g – 44g (Pair)",
    priceIndicator: "Custom Sizing Available",
    image: "/images/gold-bangles-stack.jpg",
    description:
      "Artisanal South Indian bangles set with vibrant festive stones and classic gold beading, crafted for bridal trousseaus.",
    craftNote: "Hand-set bezel stonework with smooth inner comfort band",
    featured: true,
  },
  {
    id: "sterling-pooja-thali",
    name: "Pure Silver Pooja Thali & Diya Ensemble",
    category: "silverware",
    categoryLabel: "Silverware & Articles",
    purity: "925 & 999 Fine Silver",
    weightRange: "350g – 900g",
    priceIndicator: "Gift Box Included",
    image: "/images/silver-pooja.jpg",
    description:
      "Ceremonial sterling silver thali set accompanied by an ornate diya lamp and traditional kalash for auspicious occasions and gifting.",
    craftNote: "Hand-hammered finish with anti-tarnish lacquer protection",
    featured: true,
  },
  {
    id: "diamond-paisley-bangle",
    name: "Paisley Pave Diamond Bracelet",
    category: "bangles",
    categoryLabel: "Bangles & Bracelets",
    purity: "18K Gold | Natural Diamonds",
    weightRange: "14g – 19g",
    priceIndicator: "Certified Fine Jewellery",
    image: "/images/bangle.jpg",
    description:
      "Delicate interlocking paisley motifs encrusted with precision-set diamonds for contemporary bridal and festive styling.",
    craftNote: "Micro-prong setting crafted for maximum light dispersion",
  },
  {
    id: "celestial-pendant-chain",
    name: "Layered Crescent & Gemstone Pendant",
    category: "timepieces",
    categoryLabel: "Pendants & Chains",
    purity: "22K / 18K Hallmarked Gold",
    weightRange: "6g – 14g",
    priceIndicator: "Everyday Luxury",
    image: "/images/necklace.jpg",
    description:
      "Modern everyday gold chains paired with celestial crescent and faceted gemstone pendants for effortless daily elegance.",
    craftNote: "Italian-inspired diamond-cut links with secure lobster clasp",
  },
  {
    id: "sacred-mangalsutra-chain",
    name: "Contemporary Gold & Black-Bead Mangalsutra",
    category: "gold-necklaces",
    categoryLabel: "Gold Bridal & Temple",
    purity: "22K 916 BIS Hallmarked",
    weightRange: "10g – 18g",
    priceIndicator: "In-Showroom Collection",
    image: "/images/mangalsutra.jpg",
    description:
      "Minimalist sacred mangalsutra featuring fine box-link gold chains, onyx beads, and a sculpted gold bell drop.",
    craftNote: "Seamless daily-wear silhouette blending tradition and grace",
  },
  {
    id: "artisan-silver-bangles",
    name: "Handcrafted Sterling Silver Kada Stack",
    category: "silverware",
    categoryLabel: "Silverware & Articles",
    purity: "925 Sterling Silver",
    weightRange: "45g – 85g",
    priceIndicator: "Everyday & Festive",
    image: "/images/silver-bangles.jpg",
    description:
      "Multi-textured sterling silver bangles ranging from mirror-sleek bands to twisted rope and beaded artisan borders.",
    craftNote: "Hallmarked 925 silver crafted for lasting brilliance",
  },
  {
    id: "heritage-pearl-strand",
    name: "Lustrous Pearl & Diamond Clasp Necklace",
    category: "diamonds",
    categoryLabel: "Certified Diamond",
    purity: "18K White Gold & Natural Pearls",
    weightRange: "24g – 32g",
    priceIndicator: "Bespoke Presentation Box",
    image: "/images/bridal-gold.jpg",
    description:
      "Hand-knotted lustrous pearl strand anchored by a sculpted diamond floral rosette clasp, ideal for receptions and heirlooms.",
    craftNote: "Double-silk knotting between each matched pearl",
  },
];

export const HERITAGE_CHAPTERS: HeritageChapter[] = [
  {
    step: "01",
    eyebrow: "Chapter I — Certified Purity",
    title: "Every Gram Verified with 916 BIS HUID Hallmarking",
    description:
      "At S.M. Jewellers on Munichalai Road, purity is non-negotiable. Every gold ornament carries transparent BIS 916 HUID verification and clear caratage billing.",
    highlight: "100% HUID Hallmarked Gold & Transparent Billing",
    image: "/images/temple-lakshmi-haram.jpg",
  },
  {
    step: "02",
    eyebrow: "Chapter II — Madurai Bridal Craft",
    title: "Temple Heirlooms & Contemporary Chokers",
    description:
      "From ornate Lakshmi Harams and Kemp bridal sets to featherlight daily chains, our showcases curate artistry rooted in Madurai's timeless goldsmith heritage.",
    highlight: "Custom Bridal Trousseau Consultations",
    image: "/images/temple-haram.jpg",
  },
  {
    step: "03",
    eyebrow: "Chapter III — Diamonds & Silverware",
    title: "VVS Diamonds, Platinum & Ceremonial Silver",
    description:
      "Discover certified solitaire rings, platinum bands, sterling silver pooja thalis, anklets, and showroom timepieces under one trusted Lakshmipuram roof.",
    highlight: "IGI Certified Diamonds & 925/999 Pure Silver",
    image: "/images/silver-pooja.jpg",
  },
  {
    step: "04",
    eyebrow: "Chapter IV — Smart Gold Savings",
    title: "Flexible Monthly Chit Schemes & Custom Orders",
    description:
      "Plan future family weddings effortlessly through our transparent gold and silver chit investment schemes, or commission a bespoke heirloom from your own sketch.",
    highlight: "4.9-Star Rated Trust in Lakshmipuram, Madurai",
    image: "/images/ring.jpg",
  },
];

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: "rev-1",
    author: "Karthikeyan R.",
    occasion: "Bridal Necklace & Jhumka Purchase",
    rating: 5,
    quote:
      "Outstanding collection near New Arun Hospital on Munichalai Road. The staff patiently showed dozens of 916 temple designs with completely transparent weight and making charges.",
  },
  {
    id: "rev-2",
    author: "Meenakshi S.",
    occasion: "Gold Savings Chit & Custom Bangles",
    rating: 5,
    quote:
      "We completed our 11-month gold chit scheme smoothly and redeemed it for custom Kemp gold kadas. Genuine craftsmanship and warm hospitality.",
  },
  {
    id: "rev-3",
    author: "Aravindhan V.",
    occasion: "Silver Pooja Articles & Diamond Ring",
    rating: 5,
    quote:
      "One of the most trustworthy showrooms in Lakshmipuram. Bought a certified diamond ring and pure silver pooja set—immaculate finish and fair pricing.",
  },
];
