import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readStore, writeStore } from "@/lib/store";
import type { StoreRates } from "@/types/store";

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<StoreRates>;
    const current = readStore();

    const toPos = (val: unknown, fallback: number) => {
      const n = Number(val);
      return Number.isFinite(n) && n >= 0 ? n : fallback;
    };

    const updated = writeStore({
      ...current,
      rates: {
        date:
          typeof body.date === "string" && body.date.trim()
            ? body.date.trim()
            : new Date().toISOString().slice(0, 10),
        gold24k: toPos(body.gold24k, current.rates.gold24k),
        gold22k: toPos(body.gold22k, current.rates.gold22k),
        gold18k: toPos(body.gold18k, current.rates.gold18k),
        gold14k: toPos(body.gold14k, current.rates.gold14k),
        silver999: toPos(body.silver999, current.rates.silver999),
        silver925: toPos(body.silver925, current.rates.silver925),
        platinum: toPos(body.platinum, current.rates.platinum),
        diamondVvs: toPos(body.diamondVvs, current.rates.diamondVvs),
      },
    });

    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ ok: true, store: updated });
  } catch {
    return NextResponse.json({ error: "Could not save rates." }, { status: 400 });
  }
}
