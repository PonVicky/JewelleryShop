import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readStore, writeStore } from "@/lib/store";
import type {
  StoreChitConfig,
  StoreHeroSlide,
  StoreReview,
  StoreShopInfo,
} from "@/types/store";

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      heroSlides?: StoreHeroSlide[];
      chit?: Partial<StoreChitConfig>;
      reviews?: StoreReview[];
      shopInfo?: Partial<StoreShopInfo>;
    };
    const current = readStore();

    const updated = writeStore({
      ...current,
      heroSlides: Array.isArray(body.heroSlides)
        ? body.heroSlides
        : current.heroSlides,
      chit: body.chit
        ? {
            durationMonths: Math.max(
              1,
              Math.min(36, Number(body.chit.durationMonths) || current.chit.durationMonths)
            ),
            bonusPercent: Math.max(
              0,
              Math.min(200, Number(body.chit.bonusPercent ?? current.chit.bonusPercent))
            ),
            presets:
              Array.isArray(body.chit.presets) && body.chit.presets.length > 0
                ? body.chit.presets
                    .map((n) => Math.max(500, Math.round(Number(n) || 0)))
                    .filter((n) => n > 0)
                : current.chit.presets,
          }
        : current.chit,
      reviews: Array.isArray(body.reviews) ? body.reviews : current.reviews,
      shopInfo: body.shopInfo
        ? { ...current.shopInfo, ...body.shopInfo }
        : current.shopInfo,
    });

    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ ok: true, store: updated });
  } catch {
    return NextResponse.json({ error: "Could not save content." }, { status: 400 });
  }
}
