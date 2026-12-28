export interface BhimaProduct {
  id: number;
  sku: string;
  name: string;
  price: number;
  finalPrice: number;
  image: string;
  description: string;
  stockStatus: string;
  badge: string | null;
  purity: string;
  weight: string;
  metalType: string;
  makingCharges: string;
  gstAmount: number;
  gstPercent: number;
  metalValue: number;
  metalRate: number;
  stoneValue: string;
  stoneWeight: string;
}

export interface BhimaProductTab {
  tabId: string;
  label: string;
  products: BhimaProduct[];
}

export interface BhimaSectionItem {
  title: string;
  subtitle: string;
  scriptTitle: string;
  tag: string;
  label: string;
  text: string;
  ctaText: string;
  image: string | null;
  icon: string | null;
  videoUrl: string | null;
  likes: string;
  comments: string;
  views: string;
  linkUrl: string;
  rating: number;
  author: string;
  location: string;
}

export interface BhimaBlockFeature {
  image: string | null;
  icon: string | null;
  label: string;
  text: string;
}

export interface BhimaSectionBlock {
  heading: string;
  subheading: string;
  bodyLines: string[];
  image: string | null;
  ctaText: string;
  ctaLink: string;
  features: BhimaBlockFeature[];
}

export interface BhimaHomeSection {
  code: string;
  type: string;
  position: number;
  title: string;
  subtitle: string;
  description: string;
  categoryTag: string;
  dividerTitle: string;
  block?: BhimaSectionBlock;
  items?: BhimaSectionItem[];
  productTabs?: BhimaProductTab[];
}

export interface BhimaCategoryChild {
  id: number;
  name: string;
  urlKey: string;
  image: string | null;
}

export interface BhimaCategory {
  id: number;
  name: string;
  urlKey: string;
  icon: string | null;
  children: BhimaCategoryChild[];
}

export interface BhimaMetalRates {
  date: string;
  currency: string;
  gold: {
    date: string;
    rate_24k: number;
    rate_22k: number;
    rate_18k: number;
    rate_14k: number;
    currency: string;
    source: string;
  };
  silver: {
    date: string;
    rate_999: number;
    rate_925: number;
    currency: string;
    source: string;
  };
  platinum: {
    date: string;
    rate: number;
    currency: string;
    source: string;
  };
  diamond: {
    date: string;
    rate_vvs: number;
    currency: string;
    source: string;
  };
}
