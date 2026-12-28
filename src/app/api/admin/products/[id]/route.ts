import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readStore, writeStore } from "@/lib/store";
import { CATEGORY_OPTIONS } from "@/lib/storeShared";
import type { StoreCategorySlug, StoreMetalGroup, StoreProduct } from "@/types/store";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const numericId = Number(id);
    const body = (await request.json()) as Partial<StoreProduct>;
    const current = readStore();
    const index = current.products.findIndex((p) => p.id === numericId);
    if (index === -1) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const existing = current.products[index];
    const catSlug = (body.category || existing.category) as StoreCategorySlug;
    const catOpt = CATEGORY_OPTIONS.find((c) => c.slug === catSlug) ?? {
      slug: existing.category,
      label: existing.categoryLabel,
    };
    const metalGroup: StoreMetalGroup =
      body.metalGroup === "silver" ||
      body.metalGroup === "diamond" ||
      body.metalGroup === "gold"
        ? body.metalGroup
        : existing.metalGroup;
    const weightGrams = Math.max(
      0.1,
      body.weightGrams !== undefined ? Number(body.weightGrams) || existing.weightGrams : existing.weightGrams
    );
    const makingPercent = Math.min(
      100,
      Math.max(
        0,
        body.makingPercent !== undefined ? Number(body.makingPercent) || 0 : existing.makingPercent
      )
    );

    const updatedProduct: StoreProduct = {
      ...existing,
      sku: typeof body.sku === "string" && body.sku.trim() ? body.sku.trim() : existing.sku,
      name: typeof body.name === "string" && body.name.trim() ? body.name.trim() : existing.name,
      category: catOpt.slug,
      categoryLabel: catOpt.label,
      metalGroup,
      purity:
        typeof body.purity === "string" && body.purity.trim()
          ? body.purity.trim()
          : existing.purity,
      weightGrams,
      weightRange:
        typeof body.weightRange === "string" && body.weightRange.trim()
          ? body.weightRange.trim()
          : `${weightGrams.toFixed(1)}g`,
      makingPercent,
      image:
        typeof body.image === "string" && body.image.trim()
          ? body.image.trim()
          : existing.image,
      description:
        typeof body.description === "string"
          ? body.description.trim()
          : existing.description,
      badge:
        body.badge === null
          ? null
          : typeof body.badge === "string"
            ? body.badge.trim().toUpperCase() || null
            : existing.badge,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
    };

    const nextProducts = [...current.products];
    nextProducts[index] = updatedProduct;
    const updated = writeStore({ ...current, products: nextProducts });

    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ ok: true, product: updatedProduct, store: updated });
  } catch {
    return NextResponse.json({ error: "Could not update item." }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  const current = readStore();
  const nextProducts = current.products.filter((p) => p.id !== numericId);

  if (nextProducts.length === current.products.length) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  const updated = writeStore({ ...current, products: nextProducts });
  revalidatePath("/");
  revalidatePath("/gallery");
  return NextResponse.json({ ok: true, store: updated });
}
