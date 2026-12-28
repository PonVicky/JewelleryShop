import { ALL_PRODUCTS } from "@/data/mybhima";
import { SM_PRODUCTS } from "@/data/sm";
import type { BhimaProduct } from "@/types/mybhima";

export type GalleryCategorySlug =
  | "all"
  | "chains"
  | "rings"
  | "bangles"
  | "necklaces"
  | "haarams"
  | "drops"
  | "pendants"
  | "diamonds"
  | "silverware";

export interface GalleryItem extends BhimaProduct {
  galleryCategory: Exclude<GalleryCategorySlug, "all">;
  galleryCategoryLabel: string;
  metalGroup: "gold" | "diamond" | "silver";
  sourceTag: "Showroom Signature" | "Studio Collection";
}

export const GALLERY_CATEGORIES: {
  slug: GalleryCategorySlug;
  label: string;
  description: string;
  thumb: string;
}[] = [
  {
    slug: "all",
    label: "All Pieces",
    description: "Complete S.M. Jewellers showroom & studio gallery.",
    thumb: "/sites/sm/images/temple-lakshmi-haram.jpg",
  },
  {
    slug: "chains",
    label: "Chains",
    description: "Classic and timeless chains for every occasion.",
    thumb: "/sites/sm/images/mangalsutra.jpg",
  },
  {
    slug: "rings",
    label: "Rings",
    description: "Elegant gold rings crafted to symbolize beauty, love, and everyday luxury.",
    thumb: "/sites/sm/images/ring.jpg",
  },
  {
    slug: "bangles",
    label: "Bangles",
    description: "Elegant bangles for a timeless look.",
    thumb: "/sites/sm/images/gold-bangles-stack.jpg",
  },
  {
    slug: "necklaces",
    label: "Necklaces",
    description: "Beautiful necklaces that add charm to any outfit.",
    thumb: "/images/gallery/becgsswbane2608515_view_1.jpg",
  },
  {
    slug: "haarams",
    label: "Haarams",
    description: "Exquisite Haaram sets that captivate every gaze.",
    thumb: "/sites/sm/images/temple-lakshmi-haram.jpg",
  },
  {
    slug: "drops",
    label: "Drops",
    description: "Traditional drops & jhumkas for a festive touch.",
    thumb: "/images/gallery/becgjswbaea2608221_view_1.jpg",
  },
  {
    slug: "pendants",
    label: "Pendants",
    description: "Delicate celestial & gemstone pendants for daily grace.",
    thumb: "/sites/sm/images/necklace.jpg",
  },
  {
    slug: "diamonds",
    label: "Diamonds",
    description: "IGI certified solitaires and fine diamond jewellery.",
    thumb: "/sites/sm/images/bridal-gold.jpg",
  },
  {
    slug: "silverware",
    label: "Silverware",
    description: "925 & 999 pure silver pooja articles and gifting.",
    thumb: "/sites/sm/images/silver-pooja.jpg",
  },
];

function classifyStudioProduct(p: BhimaProduct): {
  slug: Exclude<GalleryCategorySlug, "all">;
  label: string;
  metalGroup: "gold" | "diamond" | "silver";
} {
  const name = p.name.toLowerCase();
  const purity = p.purity.toLowerCase();
  const isSilver = purity.includes("silver") || name.includes("silver");
  const isDiamond = purity.includes("18k") || name.includes("diamond");
  const metalGroup = isSilver ? "silver" : isDiamond ? "diamond" : "gold";

  if (name.includes("earring") || name.includes("drop") || name.includes("jhumka")) {
    return { slug: "drops", label: "Drops & Earrings", metalGroup };
  }
  if (name.includes("bangle") || name.includes("bracelet") || name.includes("kada")) {
    return { slug: "bangles", label: "Bangles & Bracelets", metalGroup };
  }
  if (name.includes("ring")) {
    return { slug: "rings", label: "Rings", metalGroup };
  }
  if (name.includes("pendant")) {
    return { slug: "pendants", label: "Pendants", metalGroup };
  }
  if (name.includes("necklace") || name.includes("haram")) {
    return {
      slug: name.includes("lakshmi") ? "haarams" : "necklaces",
      label: name.includes("lakshmi") ? "Haarams" : "Necklaces",
      metalGroup,
    };
  }
  if (isSilver) return { slug: "silverware", label: "Silverware", metalGroup };
  if (isDiamond) return { slug: "diamonds", label: "Diamonds", metalGroup };
  return { slug: "chains", label: "Chains", metalGroup };
}

function mapSMProduct(p: (typeof SM_PRODUCTS)[number]): GalleryItem {
  const lower = p.name.toLowerCase();
  let slug: Exclude<GalleryCategorySlug, "all"> = "necklaces";
  let label = p.categoryLabel;

  if (lower.includes("haram")) {
    slug = "haarams";
    label = "Haarams";
  } else if (lower.includes("mangalsutra") || lower.includes("chain")) {
    slug = "chains";
    label = "Chains";
  } else if (lower.includes("pendant")) {
    slug = "pendants";
    label = "Pendants";
  } else if (lower.includes("ring")) {
    slug = "rings";
    label = "Rings";
  } else if (lower.includes("jhumka") || lower.includes("earring")) {
    slug = "drops";
    label = "Drops & Jhumkas";
  } else if (lower.includes("bangle") || lower.includes("bracelet") || lower.includes("kada")) {
    slug = "bangles";
    label = "Bangles & Bracelets";
  } else if (p.categoryKey === "silverware") {
    slug = "silverware";
    label = "Silverware";
  } else if (p.categoryKey === "diamonds") {
    slug = "diamonds";
    label = "Diamonds";
  } else {
    slug = "necklaces";
    label = "Necklaces";
  }

  return {
    ...p,
    galleryCategory: slug,
    galleryCategoryLabel: label,
    metalGroup: p.metalType === "silver" ? "silver" : p.metalType === "diamond" ? "diamond" : "gold",
    sourceTag: "Showroom Signature",
  };
}

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...SM_PRODUCTS.map(mapSMProduct),
  ...ALL_PRODUCTS.map((p) => {
    const info = classifyStudioProduct(p);
    return {
      ...p,
      sku: `SM-${p.sku.slice(-6)}`,
      stockStatus: "Available on Order",
      galleryCategory: info.slug,
      galleryCategoryLabel: info.label,
      metalGroup: info.metalGroup,
      sourceTag: "Studio Collection" as const,
    };
  }),
];
