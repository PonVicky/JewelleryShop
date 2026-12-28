"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  Coins,
  ExternalLink,
  Gem,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Store,
  Trash2,
  X,
} from "lucide-react";
import {
  CATEGORY_OPTIONS,
  computeStoreProduct,
  formatINR,
} from "@/lib/storeShared";
import type {
  StoreCategorySlug,
  StoreChitConfig,
  StoreData,
  StoreHeroSlide,
  StoreMetalGroup,
  StoreProduct,
  StoreRates,
  StoreReview,
  StoreShopInfo,
} from "@/types/store";

type TabId = "overview" | "rates" | "products" | "chit" | "content";

const PURITY_PRESETS = [
  "22K 916 BIS Hallmarked",
  "18K Gold | VVS-EF",
  "24K Pure Gold",
  "925 Sterling Silver",
  "999 Fine Silver",
];

const BADGE_PRESETS = ["", "NEW", "SIGNATURE", "BRIDAL", "FEATURED", "GIFTING", "IGI CERT"];

interface ProductDraft {
  id?: number;
  name: string;
  sku: string;
  category: StoreCategorySlug;
  metalGroup: StoreMetalGroup;
  purity: string;
  weightGrams: string;
  weightRange: string;
  makingPercent: string;
  image: string;
  description: string;
  badge: string;
  featured: boolean;
}

function emptyDraft(): ProductDraft {
  return {
    name: "",
    sku: "",
    category: "necklaces",
    metalGroup: "gold",
    purity: "22K 916 BIS Hallmarked",
    weightGrams: "10",
    weightRange: "10g – 16g",
    makingPercent: "14",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
    description: "",
    badge: "NEW",
    featured: true,
  };
}

function productToDraft(p: StoreProduct): ProductDraft {
  return {
    id: p.id,
    name: p.name,
    sku: p.sku,
    category: p.category,
    metalGroup: p.metalGroup,
    purity: p.purity,
    weightGrams: String(p.weightGrams),
    weightRange: p.weightRange,
    makingPercent: String(p.makingPercent),
    image: p.image,
    description: p.description,
    badge: p.badge || "",
    featured: p.featured,
  };
}

export function AdminDashboard({ initialStore }: { initialStore: StoreData }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [store, setStore] = useState<StoreData>(initialStore);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  // Rates draft
  const [ratesDraft, setRatesDraft] = useState<StoreRates>(initialStore.rates);

  // Product list filters & modal
  const [prodSearch, setProdSearch] = useState("");
  const [prodCatFilter, setProdCatFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [uploading, setUploading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Chit, Hero, Reviews, Showroom drafts
  const [chitDraft, setChitDraft] = useState<StoreChitConfig>(initialStore.chit);
  const [presetsText, setPresetsText] = useState(initialStore.chit.presets.join(", "));
  const [heroDraft, setHeroDraft] = useState<StoreHeroSlide[]>(initialStore.heroSlides);
  const [reviewsDraft, setReviewsDraft] = useState<StoreReview[]>(initialStore.reviews);
  const [shopDraft, setShopDraft] = useState<StoreShopInfo>(initialStore.shopInfo);

  const notify = (text: string, kind: "ok" | "err" = "ok") => {
    setToast({ kind, text });
    window.setTimeout(() => setToast((c) => (c?.text === text ? null : c)), 3200);
  };

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return store.products.filter((p) => {
      if (prodCatFilter !== "all" && p.category !== prodCatFilter) return false;
      if (q && !`${p.name} ${p.sku} ${p.categoryLabel} ${p.purity}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [store.products, prodSearch, prodCatFilter]);

  const draftPreviewPrice = useMemo(() => {
    const previewProd: StoreProduct = {
      id: draft.id ?? 0,
      sku: draft.sku,
      name: draft.name,
      category: draft.category,
      categoryLabel: draft.category,
      metalGroup: draft.metalGroup,
      purity: draft.purity,
      weightGrams: Number(draft.weightGrams) || 0,
      weightRange: draft.weightRange,
      makingPercent: Number(draft.makingPercent) || 0,
      image: draft.image,
      description: draft.description,
      badge: draft.badge || null,
      featured: draft.featured,
    };
    return computeStoreProduct(previewProd, store.rates).finalPrice;
  }, [draft, store.rates]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleAutoCalcGold = () => {
    const g24 = Number(ratesDraft.gold24k) || 0;
    if (g24 <= 0) return;
    setRatesDraft((prev) => ({
      ...prev,
      gold22k: Math.round(g24 * (22 / 24)),
      gold18k: Math.round(g24 * (18 / 24)),
      gold14k: Math.round(g24 * (14 / 24)),
    }));
    notify("Calculated 22K, 18K & 14K from 24K rate!");
  };

  const saveRates = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/rates", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ratesDraft),
      });
      const data = (await res.json()) as { ok?: boolean; store?: StoreData; error?: string };
      if (!res.ok || !data.store) {
        notify(data.error || "Could not save rates.", "err");
      } else {
        setStore(data.store);
        setRatesDraft(data.store.rates);
        notify("Saved! Live ticker & prices updated across the site.");
      }
    } catch {
      notify("Network error while saving rates.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify(data.error || "Upload failed.", "err");
      } else {
        setDraft((prev) => ({ ...prev, image: data.url! }));
        notify("Photo uploaded successfully!");
      }
    } catch {
      notify("Could not upload image.", "err");
    } finally {
      setUploading(false);
    }
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim()) {
      notify("Please enter a jewellery name.", "err");
      return;
    }
    setSaving(true);
    try {
      const isEdit = Boolean(draft.id);
      const url = isEdit ? `/api/admin/products/${draft.id}` : "/api/admin/products";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          sku: draft.sku,
          category: draft.category,
          metalGroup: draft.metalGroup,
          purity: draft.purity,
          weightGrams: Number(draft.weightGrams) || 5,
          weightRange: draft.weightRange,
          makingPercent: Number(draft.makingPercent) || 0,
          image: draft.image,
          description: draft.description,
          badge: draft.badge || null,
          featured: draft.featured,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; store?: StoreData; error?: string };
      if (!res.ok || !data.store) {
        notify(data.error || "Could not save item.", "err");
      } else {
        setStore(data.store);
        setModalOpen(false);
        notify(isEdit ? "Jewellery item updated!" : "New piece added to Gallery & Home!");
      }
    } catch {
      notify("Network error while saving item.", "err");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id: number) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const data = (await res.json()) as { ok?: boolean; store?: StoreData; error?: string };
      if (!res.ok || !data.store) {
        notify(data.error || "Delete failed.", "err");
      } else {
        setStore(data.store);
        setConfirmDeleteId(null);
        notify("Piece removed from gallery.");
      }
    } catch {
      notify("Network error while deleting.", "err");
    } finally {
      setSaving(false);
    }
  };

  const saveContent = async (
    payload: Partial<Pick<StoreData, "chit" | "heroSlides" | "reviews" | "shopInfo">>,
    successMsg: string
  ) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; store?: StoreData; error?: string };
      if (!res.ok || !data.store) {
        notify(data.error || "Could not save changes.", "err");
      } else {
        setStore(data.store);
        notify(successMsg);
      }
    } catch {
      notify("Network error while saving.", "err");
    } finally {
      setSaving(false);
    }
  };

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "rates", label: "Daily Rates", icon: Coins },
    { id: "products", label: "Jewellery & Gallery", icon: Gem },
    { id: "chit", label: "Gold Chit Plans", icon: Calculator },
    { id: "content", label: "Banners & Showroom", icon: Store },
  ];

  const previewChitMonthly = chitDraft.presets[1] ?? chitDraft.presets[0] ?? 5000;
  const previewChitSaved = previewChitMonthly * chitDraft.durationMonths;
  const previewChitBonus = Math.round(previewChitMonthly * (chitDraft.bonusPercent / 100));

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#241916] flex flex-col lg:flex-row">
      {/* Left Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-[260px] shrink-0 flex-col bg-[#3A0B16] text-[#FAF5EC] p-5 sticky top-0 h-screen">
        <div className="flex items-center gap-3 pb-5 border-b border-white/15">
          <Image
            src="/sites/sm/images/sm-jewellers-logo.png"
            alt="S.M. Jewellers"
            width={132}
            height={52}
            className="h-11 w-auto object-contain"
          />
        </div>
        <p className="mt-4 px-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F2DE9A]/70">
          Showroom Admin
        </p>

        <nav className="mt-2.5 flex-1 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#C69B3A] text-[#21050C] font-semibold shadow-sm"
                    : "text-[#FAF5EC]/85 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 pt-4 border-t border-white/15">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C69B3A]/50 py-2 text-[12.5px] font-semibold text-[#F2DE9A] hover:bg-white/10 transition"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2 text-[12.5px] text-[#FAF5EC]/75 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Navigation */}
      <div className="lg:hidden sticky top-0 z-40 bg-[#3A0B16] text-white px-4 py-3 shadow-md">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <Image
              src="/sites/sm/images/sm-jewellers-logo.png"
              alt="S.M. Jewellers"
              width={90}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2DE9A]">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="rounded-lg border border-[#C69B3A]/50 px-2.5 py-1 text-[11px] font-semibold text-[#F2DE9A]"
            >
              Live ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="rounded-lg bg-white/10 p-1.5"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
                  active ? "bg-[#C69B3A] text-[#21050C] font-semibold" : "bg-white/10 text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-[1200px] w-full mx-auto">
        {/* Toast Banner */}
        {toast && (
          <div
            role="status"
            className={`fixed bottom-5 right-5 z-[140] flex items-center gap-2.5 rounded-full px-5 py-3 text-[13px] font-semibold shadow-xl animate-bhima-fade-in ${
              toast.kind === "ok"
                ? "bg-[#155E3A] text-white"
                : "bg-red-700 text-white"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-fraunces text-[28px] sm:text-[34px] font-semibold text-[#3A0B16]">
                  Welcome back, Showroom Owner
                </h1>
                <p className="text-[14px] text-[#6B5B4E]">
                  Last updated {new Date(store.updatedAt).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab("rates")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#3A0B16] px-5 py-2.5 text-[13px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition cursor-pointer"
                >
                  <Coins className="h-4 w-4" />
                  <span>Update Today&apos;s Rate</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(emptyDraft());
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#3A0B16] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#3A0B16] hover:bg-[#F4ECE0] transition cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Jewellery</span>
                </button>
              </div>
            </div>

            {/* Today's Rates Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "22K Gold (916)", value: `₹${store.rates.gold22k.toLocaleString("en-IN")}/g`, sub: "Most used" },
                { label: "24K Pure Gold", value: `₹${store.rates.gold24k.toLocaleString("en-IN")}/g`, sub: "Bullion" },
                { label: "18K Gold", value: `₹${store.rates.gold18k.toLocaleString("en-IN")}/g`, sub: "Diamonds" },
                { label: "Silver (999)", value: `₹${store.rates.silver999.toLocaleString("en-IN")}/g`, sub: "Articles" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-[#E5D8C8] bg-white p-5 shadow-sm"
                >
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#B8882D]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-sans text-[24px] font-bold text-[#3A0B16] tabular-nums">
                    {card.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#6B5B4E]">{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Showroom Stats & Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#E5D8C8] bg-white p-5">
                <p className="text-[12px] font-semibold text-[#6B5B4E]">Total Gallery Pieces</p>
                <p className="mt-1 text-[30px] font-bold text-[#241916]">{store.products.length}</p>
                <button
                  type="button"
                  onClick={() => setActiveTab("products")}
                  className="mt-2 text-[12.5px] font-semibold text-[#3A0B16] hover:underline cursor-pointer"
                >
                  Manage pieces →
                </button>
              </div>
              <div className="rounded-2xl border border-[#E5D8C8] bg-white p-5">
                <p className="text-[12px] font-semibold text-[#6B5B4E]">Gold Chit Plan</p>
                <p className="mt-1 text-[30px] font-bold text-[#241916]">
                  {store.chit.durationMonths} Mo · {store.chit.bonusPercent}%
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("chit")}
                  className="mt-2 text-[12.5px] font-semibold text-[#3A0B16] hover:underline cursor-pointer"
                >
                  Edit chit calculator →
                </button>
              </div>
              <div className="rounded-2xl border border-[#E5D8C8] bg-white p-5">
                <p className="text-[12px] font-semibold text-[#6B5B4E]">Customer Reviews</p>
                <p className="mt-1 text-[30px] font-bold text-[#241916]">
                  {store.reviews.length} · {store.shopInfo.rating}★
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("content")}
                  className="mt-2 text-[12.5px] font-semibold text-[#3A0B16] hover:underline cursor-pointer"
                >
                  Edit reviews &amp; info →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DAILY METAL RATES */}
        {activeTab === "rates" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-fraunces text-[28px] font-semibold text-[#3A0B16]">
                  Today&apos;s Metal Rates
                </h1>
                <p className="text-[14px] text-[#6B5B4E]">
                  Updating these instantly updates the scrolling ticker and all product price estimates.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoCalcGold}
                className="inline-flex items-center gap-2 rounded-full border border-[#C69B3A] bg-[#FAF3E3] px-4 py-2 text-[12.5px] font-semibold text-[#3A0B16] hover:bg-[#F1E2BE] transition cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B8882D]" />
                <span>Auto-calc 22K / 18K / 14K from 24K</span>
              </button>
            </div>

            <div className="rounded-3xl border border-[#E5D8C8] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {(
                  [
                    { key: "gold24k", label: "24K Gold (₹ / gram)" },
                    { key: "gold22k", label: "22K Gold — 916 (₹ / gram)" },
                    { key: "gold18k", label: "18K Gold (₹ / gram)" },
                    { key: "gold14k", label: "14K Gold (₹ / gram)" },
                    { key: "silver999", label: "Silver 999 (₹ / gram)" },
                    { key: "silver925", label: "Silver 925 (₹ / gram)" },
                    { key: "platinum", label: "Platinum (₹ / gram)" },
                    { key: "diamondVvs", label: "Diamond VVS (₹ / carat)" },
                  ] as { key: keyof Omit<StoreRates, "date">; label: string }[]
                ).map((field) => (
                  <div key={field.key}>
                    <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={ratesDraft[field.key]}
                      onChange={(e) =>
                        setRatesDraft((prev) => ({
                          ...prev,
                          [field.key]: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-3 text-[18px] font-semibold text-[#241916] tabular-nums outline-none focus:border-[#C69B3A] focus:bg-white"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1.5">
                    Rate Date
                  </label>
                  <input
                    type="date"
                    value={ratesDraft.date}
                    onChange={(e) =>
                      setRatesDraft((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-3 text-[16px] font-medium text-[#241916] outline-none focus:border-[#C69B3A] focus:bg-white"
                  />
                </div>
              </div>

              {/* Live Ticker Preview */}
              <div className="rounded-2xl bg-[#3A0B16] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.06em] text-[#F2DE9A] overflow-x-auto whitespace-nowrap">
                LIVE TICKER PREVIEW:&nbsp;&nbsp;
                22K GOLD ₹{Number(ratesDraft.gold22k || 0).toLocaleString("en-IN")}/G &nbsp;◆&nbsp;
                24K GOLD ₹{Number(ratesDraft.gold24k || 0).toLocaleString("en-IN")}/G &nbsp;◆&nbsp;
                18K GOLD ₹{Number(ratesDraft.gold18k || 0).toLocaleString("en-IN")}/G &nbsp;◆&nbsp;
                SILVER ₹{Number(ratesDraft.silver999 || 0).toLocaleString("en-IN")}/G
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={saveRates}
                className="rounded-full bg-[#3A0B16] px-8 py-3 text-[14px] font-semibold text-[#F2DE9A] shadow-md hover:bg-[#26060E] transition disabled:opacity-60 cursor-pointer"
              >
                {saving ? "Saving..." : "Save Today's Rates"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: JEWELLERY & GALLERY */}
        {activeTab === "products" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-fraunces text-[28px] font-semibold text-[#3A0B16]">
                  Jewellery &amp; Gallery ({filteredProducts.length})
                </h1>
                <p className="text-[14px] text-[#6B5B4E]">
                  Add photos, edit details, or remove items. Changes reflect on both `/` and `/gallery`.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDraft(emptyDraft());
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#3A0B16] px-6 py-2.5 text-[13.5px] font-semibold text-[#F2DE9A] shadow hover:bg-[#26060E] transition cursor-pointer w-fit"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Jewellery</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-[360px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A7152]" />
                <input
                  type="text"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  placeholder="Search name, SKU, or purity..."
                  className="w-full rounded-full border border-[#E5D8C8] bg-white py-2 pl-9 pr-4 text-[13px] outline-none focus:border-[#C69B3A]"
                />
              </div>
              <select
                value={prodCatFilter}
                onChange={(e) => setProdCatFilter(e.target.value)}
                aria-label="Filter by category"
                className="rounded-full border border-[#E5D8C8] bg-white px-4 py-2 text-[13px] font-medium outline-none focus:border-[#C69B3A] cursor-pointer"
              >
                <option value="all">All Categories</option>
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-[#E5D8C8] bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#EFE5D7] bg-[#FAF5EC] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B5B4E]">
                    <th className="py-3.5 px-4">Item</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Purity &amp; Wt</th>
                    <th className="py-3.5 px-4">Est. Price</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2E9DB] text-[13.5px]">
                  {filteredProducts.map((p) => {
                    const priced = computeStoreProduct(p, store.rates);
                    return (
                      <tr key={p.id} className="hover:bg-[#FBF8F3]/70">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#F4ECE0] border border-[#E5D8C8]">
                              <Image src={p.image} alt={p.name} fill className="object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#241916] line-clamp-1">
                                {p.name}
                              </p>
                              <p className="text-[11px] text-[#8A7152]">
                                {p.sku}
                                {p.badge && (
                                  <span className="ml-2 rounded bg-[#3A0B16] px-1.5 py-0.5 text-[9px] font-bold text-[#F2DE9A]">
                                    {p.badge}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#5F4E41]">{p.categoryLabel}</td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-[#241916]">{p.purity}</p>
                          <p className="text-[11.5px] text-[#6B5B4E]">
                            {p.weightGrams}g · {p.makingPercent}% making
                          </p>
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#3A0B16] tabular-nums">
                          {formatINR(priced.finalPrice)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setDraft(productToDraft(p));
                                setModalOpen(true);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E5D8C8] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#3A0B16] hover:border-[#C69B3A] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              <span>Edit</span>
                            </button>
                            {confirmDeleteId === p.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => deleteProduct(p.id)}
                                  className="rounded-lg bg-red-600 px-2.5 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded-lg border px-2 py-1.5 text-[11px] cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: GOLD CHIT PLANS */}
        {activeTab === "chit" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-fraunces text-[28px] font-semibold text-[#3A0B16]">
                Gold Chit Estimator Settings
              </h1>
              <p className="text-[14px] text-[#6B5B4E]">
                Update the duration, bonus percentage, and quick monthly buttons shown to customers.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl border border-[#E5D8C8] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1.5">
                      Plan Duration (Months)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={36}
                      value={chitDraft.durationMonths}
                      onChange={(e) =>
                        setChitDraft((p) => ({
                          ...p,
                          durationMonths: Number(e.target.value) || 11,
                        }))
                      }
                      className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-3 text-[16px] font-semibold outline-none focus:border-[#C69B3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1.5">
                      Bonus Benefit (% of 1 month)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={200}
                      value={chitDraft.bonusPercent}
                      onChange={(e) =>
                        setChitDraft((p) => ({
                          ...p,
                          bonusPercent: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-3 text-[16px] font-semibold outline-none focus:border-[#C69B3A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1.5">
                    Preset Monthly Amounts (comma-separated ₹)
                  </label>
                  <input
                    type="text"
                    value={presetsText}
                    onChange={(e) => {
                      setPresetsText(e.target.value);
                      const nums = e.target.value
                        .split(",")
                        .map((s) => Number(s.trim()))
                        .filter((n) => Number.isFinite(n) && n >= 500);
                      if (nums.length > 0) setChitDraft((p) => ({ ...p, presets: nums }));
                    }}
                    placeholder="2000, 5000, 10000, 20000, 50000"
                    className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-4 py-3 text-[15px] outline-none focus:border-[#C69B3A]"
                  />
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    saveContent(
                      { chit: chitDraft },
                      "Gold Chit Estimator updated live!"
                    )
                  }
                  className="rounded-full bg-[#3A0B16] px-8 py-3 text-[14px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition cursor-pointer"
                >
                  {saving ? "Saving..." : "Save Chit Settings"}
                </button>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#3A0B16] p-6 sm:p-8 text-[#FAF5EC] space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2DE9A]">
                  Live Example Preview
                </p>
                <p className="font-fraunces text-[24px] font-semibold">
                  ₹{previewChitMonthly.toLocaleString("en-IN")} / month
                </p>
                <div className="space-y-1.5 text-[14px] text-[#F2E7D8]/90 pt-2">
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span className="font-semibold">{chitDraft.durationMonths} Months</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Deposited</span>
                    <span className="font-semibold">{formatINR(previewChitSaved)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Bonus ({chitDraft.bonusPercent}%)</span>
                    <span className="font-semibold text-[#F2DE9A]">
                      +{formatINR(previewChitBonus)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/20 pt-2 text-[16px] font-bold text-white">
                    <span>Maturity Value</span>
                    <span>{formatINR(previewChitSaved + previewChitBonus)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BANNERS, REVIEWS & SHOWROOM INFO */}
        {activeTab === "content" && (
          <div className="space-y-8">
            <h1 className="font-fraunces text-[28px] font-semibold text-[#3A0B16]">
              Banners, Reviews &amp; Showroom Details
            </h1>

            {/* Showroom Contact Details */}
            <div className="rounded-3xl border border-[#E5D8C8] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
              <h2 className="font-sans text-[18px] font-semibold text-[#3A0B16]">
                Showroom Contact &amp; WhatsApp Info
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    { key: "name", label: "Showroom Name" },
                    { key: "locationShort", label: "Short Location" },
                    { key: "phonePrimary", label: "Primary Phone" },
                    { key: "phoneSecondary", label: "Secondary Phone" },
                    { key: "whatsappNumber", label: "WhatsApp Number (with 91, no +)" },
                    { key: "hours", label: "Opening Hours" },
                    { key: "rating", label: "Justdial Rating (e.g. 4.9)" },
                    { key: "reviewSource", label: "Review Source Label" },
                  ] as { key: keyof StoreShopInfo; label: string }[]
                ).map((f) => (
                  <div key={f.key}>
                    <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#6B5B4E] mb-1">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={shopDraft[f.key]}
                      onChange={(e) =>
                        setShopDraft((p) => ({ ...p, [f.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#C69B3A]"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#6B5B4E] mb-1">
                    Full Address
                  </label>
                  <textarea
                    rows={2}
                    value={shopDraft.address}
                    onChange={(e) =>
                      setShopDraft((p) => ({ ...p, address: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#C69B3A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#6B5B4E] mb-1">
                    Justdial Listing URL
                  </label>
                  <input
                    type="url"
                    value={shopDraft.justdialUrl}
                    onChange={(e) =>
                      setShopDraft((p) => ({ ...p, justdialUrl: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5D8C8] bg-[#FBF8F3] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#C69B3A]"
                  />
                </div>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  saveContent(
                    { shopInfo: shopDraft },
                    "Showroom info & WhatsApp updated!"
                  )
                }
                className="rounded-full bg-[#3A0B16] px-7 py-2.5 text-[13.5px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition cursor-pointer"
              >
                Save Showroom Details
              </button>
            </div>

            {/* Customer Reviews */}
            <div className="rounded-3xl border border-[#E5D8C8] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-sans text-[18px] font-semibold text-[#3A0B16]">
                  Customer Reviews ({reviewsDraft.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setReviewsDraft((prev) => [
                      ...prev,
                      {
                        id: `rev-${Date.now()}`,
                        author: "Happy Customer",
                        occasion: "Gold Jewellery Purchase",
                        rating: 5,
                        title: "Wonderful Service",
                        quote: "Lovely designs and transparent billing at S.M. Jewellers.",
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3A0B16] px-4 py-1.5 text-[12px] font-semibold text-[#3A0B16] hover:bg-[#F4ECE0] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Review</span>
                </button>
              </div>

              <div className="space-y-4">
                {reviewsDraft.map((rev, idx) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-[#EFE5D7] bg-[#FBF8F3] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Customer Name"
                        value={rev.author}
                        onChange={(e) => {
                          const next = [...reviewsDraft];
                          next[idx] = { ...rev, author: e.target.value };
                          setReviewsDraft(next);
                        }}
                        className="rounded-lg border border-[#E5D8C8] bg-white px-3 py-2 text-[13px]"
                      />
                      <input
                        type="text"
                        placeholder="Occasion / Purchase"
                        value={rev.occasion}
                        onChange={(e) => {
                          const next = [...reviewsDraft];
                          next[idx] = { ...rev, occasion: e.target.value };
                          setReviewsDraft(next);
                        }}
                        className="rounded-lg border border-[#E5D8C8] bg-white px-3 py-2 text-[13px]"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Short Title"
                          value={rev.title}
                          onChange={(e) => {
                            const next = [...reviewsDraft];
                            next[idx] = { ...rev, title: e.target.value };
                            setReviewsDraft(next);
                          }}
                          className="flex-1 rounded-lg border border-[#E5D8C8] bg-white px-3 py-2 text-[13px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setReviewsDraft((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label="Remove review"
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={rev.quote}
                      onChange={(e) => {
                        const next = [...reviewsDraft];
                        next[idx] = { ...rev, quote: e.target.value };
                        setReviewsDraft(next);
                      }}
                      className="w-full rounded-lg border border-[#E5D8C8] bg-white px-3 py-2 text-[13px]"
                    />
                    <div className="flex items-center gap-1.5 text-[12px] text-[#6B5B4E]">
                      <span>Rating:</span>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => {
                            const next = [...reviewsDraft];
                            next[idx] = { ...rev, rating: n };
                            setReviewsDraft(next);
                          }}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              n <= rev.rating
                                ? "fill-[#C69B3A] text-[#C69B3A]"
                                : "text-[#D8CBB8]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  saveContent({ reviews: reviewsDraft }, "Customer reviews updated!")
                }
                className="rounded-full bg-[#3A0B16] px-7 py-2.5 text-[13.5px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition cursor-pointer"
              >
                Save Reviews
              </button>
            </div>

            {/* Hero Carousel Slides */}
            <div className="rounded-3xl border border-[#E5D8C8] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
              <h2 className="font-sans text-[18px] font-semibold text-[#3A0B16]">
                Homepage Hero Banners
              </h2>
              <div className="space-y-4">
                {heroDraft.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-2xl border border-[#EFE5D7] bg-[#FBF8F3] p-4"
                  >
                    <div className="md:col-span-3 relative aspect-[16/10] overflow-hidden rounded-xl bg-[#26060E]">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="md:col-span-9 space-y-2.5">
                      <input
                        type="text"
                        value={slide.title}
                        onChange={(e) => {
                          const next = [...heroDraft];
                          next[idx] = { ...slide, title: e.target.value };
                          setHeroDraft(next);
                        }}
                        placeholder="Headline"
                        className="w-full rounded-lg border border-[#E5D8C8] bg-white px-3 py-2 text-[14px] font-semibold"
                      />
                      <input
                        type="text"
                        value={slide.eyebrow}
                        onChange={(e) => {
                          const next = [...heroDraft];
                          next[idx] = { ...slide, eyebrow: e.target.value };
                          setHeroDraft(next);
                        }}
                        placeholder="Eyebrow label"
                        className="w-full rounded-lg border border-[#E5D8C8] bg-white px-3 py-1.5 text-[12.5px]"
                      />
                      <textarea
                        rows={2}
                        value={slide.subtitle}
                        onChange={(e) => {
                          const next = [...heroDraft];
                          next[idx] = { ...slide, subtitle: e.target.value };
                          setHeroDraft(next);
                        }}
                        className="w-full rounded-lg border border-[#E5D8C8] bg-white px-3 py-1.5 text-[12.5px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  saveContent({ heroSlides: heroDraft }, "Hero banners updated!")
                }
                className="rounded-full bg-[#3A0B16] px-7 py-2.5 text-[13.5px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition cursor-pointer"
              >
                Save Hero Banners
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Jewellery Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={draft.id ? "Edit Jewellery" : "Add New Jewellery"}
        >
          <form
            onSubmit={saveProduct}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#E5D8C8] bg-[#FFFDF9] p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#EFE5D7] pb-4">
              <h2 className="font-fraunces text-[24px] font-semibold text-[#3A0B16]">
                {draft.id ? "Edit Jewellery Piece" : "Add New Jewellery Piece"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F4ECE0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Upload & Preview */}
            <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-dashed border-[#C69B3A] bg-[#FBF8F3] p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5D8C8] bg-white">
                <Image
                  src={draft.image || "/sites/sm/images/temple-lakshmi-haram.jpg"}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-2">
                <p className="text-[13px] font-semibold text-[#3A0B16]">
                  Jewellery Photo
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageUpload(f);
                  }}
                />
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3A0B16] px-4 py-1.5 text-[12px] font-semibold text-[#F2DE9A] cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
                  </button>
                  <input
                    type="text"
                    value={draft.image}
                    onChange={(e) => setDraft((p) => ({ ...p, image: e.target.value }))}
                    placeholder="Or paste image path/URL"
                    className="flex-1 min-w-[160px] rounded-full border border-[#E5D8C8] bg-white px-3 py-1.5 text-[12px]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Jewellery Name *
                </label>
                <input
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Madurai Antique Lakshmi Haram"
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#C69B3A]"
                />
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Category
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      category: e.target.value as StoreCategorySlug,
                    }))
                  }
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-[14px]"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Metal Group
                </label>
                <select
                  value={draft.metalGroup}
                  onChange={(e) => {
                    const mg = e.target.value as StoreMetalGroup;
                    setDraft((p) => ({
                      ...p,
                      metalGroup: mg,
                      purity:
                        mg === "silver"
                          ? "925 Sterling Silver"
                          : mg === "diamond"
                            ? "18K Gold | VVS-EF"
                            : "22K 916 BIS Hallmarked",
                    }));
                  }}
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-[14px]"
                >
                  <option value="gold">Gold</option>
                  <option value="diamond">Diamond</option>
                  <option value="silver">Silver</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Purity Label
                </label>
                <input
                  type="text"
                  value={draft.purity}
                  onChange={(e) => setDraft((p) => ({ ...p, purity: e.target.value }))}
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2 text-[13.5px]"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {PURITY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, purity: preset }))}
                      className="rounded-full border border-[#E5D8C8] bg-[#FBF8F3] px-2.5 py-0.5 text-[11px] hover:border-[#C69B3A] cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Sample Weight (grams)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={draft.weightGrams}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, weightGrams: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Making Charge (%)
                </label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max="100"
                  value={draft.makingPercent}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, makingPercent: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Badge (Optional)
                </label>
                <select
                  value={draft.badge}
                  onChange={(e) => setDraft((p) => ({ ...p, badge: e.target.value }))}
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-[14px]"
                >
                  {BADGE_PRESETS.map((b) => (
                    <option key={b || "none"} value={b}>
                      {b || "No badge"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 text-[13px] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.featured}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#3A0B16]"
                  />
                  <span>Show on Homepage Signature Grid</span>
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#3A0B16] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Describe craftsmanship, stone work, or occasion..."
                  className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2 text-[13.5px]"
                />
              </div>
            </div>

            {/* Live Price Preview Bar */}
            <div className="flex items-center justify-between rounded-2xl bg-[#FAF3E3] border border-[#E6D3A7] px-5 py-3">
              <span className="text-[12.5px] font-medium text-[#5F4E41]">
                Auto-calculated price (today&apos;s rate + making + 3% GST)
              </span>
              <span className="text-[20px] font-bold text-[#3A0B16] tabular-nums">
                {formatINR(draftPreviewPrice)}
              </span>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#E5D8C8] px-6 py-2.5 text-[13.5px] font-semibold text-[#5F4E41] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-[#3A0B16] px-7 py-2.5 text-[13.5px] font-semibold text-[#F2DE9A] hover:bg-[#26060E] transition disabled:opacity-60 cursor-pointer"
              >
                {saving ? "Saving..." : draft.id ? "Save Changes" : "Add Piece"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
