import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readStore, writeStore } from "@/lib/store";
import { CATEGORY_OPTIONS } from "@/lib/storeShared";
import type { StoreCategorySlug, StoreMetalGroup, StoreProduct } from "@/types/store";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<StoreProduct>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name) {
      return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    }

    const current = readStore();
    const maxId = current.products.reduce((m, p) => Math.max(m, p.id), 9000);
    const catSlug = (body.category || "necklaces") as StoreCategorySlug;
    const catOpt = CATEGORY_OPTIONS.find((c) => c.slug === catSlug) ?? CATEGORY_OPTIONS[3];
    const metalGroup: StoreMetalGroup =
      body.metalGroup === "silver" || body.metalGroup === "diamond"
        ? body.metalGroup
        : "gold";
    const weightGrams = Math.max(0.1, Number(body.weightGrams) || 5);
    const makingPercent = Math.min(100, Math.max(0, Number(body.makingPercent) || 14));

    const newProduct: StoreProduct = {
      id: maxId + 1,
      sku:
        typeof body.sku === "string" && body.sku.trim()
          ? body.sku.trim()
          : `SM-${catSlug.slice(0, 2).toUpperCase()}-${String(maxId + 1).slice(-3)}`,
      name,
      category: catOpt.slug,
      categoryLabel: catOpt.label,
      metalGroup,
      purity:
        typeof body.purity === "string" && body.purity.trim()
          ? body.purity.trim()
          : metalGroup === "silver"
            ? "925 Sterling Silver"
            : metalGroup === "diamond"
              ? "18K Gold | VVS-EF"
              : "22K 916 BIS Hallmarked",
      weightGrams,
      weightRange:
        typeof body.weightRange === "string" && body.weightRange.trim()
          ? body.weightRange.trim()
          : `${weightGrams.toFixed(1)}g`,
      makingPercent,
      image:
        typeof body.image === "string" && body.image.trim()
          ? body.image.trim()
          : "/sites/sm/images/temple-lakshmi-haram.jpg",
      description:
        typeof body.description === "string" && body.description.trim()
          ? body.description.trim()
          : "Crafted with certified purity at S.M. Jewellers, Munichalai Road, Madurai.",
      badge:
        typeof body.badge === "string" && body.badge.trim()
          ? body.badge.trim().toUpperCase()
          : null,
      featured: Boolean(body.featured),
    };

    const updated = writeStore({
      ...current,
      products: [newProduct, ...current.products],
    });

    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ ok: true, product: newProduct, store: updated });
  } catch {
    return NextResponse.json({ error: "Could not add jewellery item." }, { status: 400 });
  }
}
