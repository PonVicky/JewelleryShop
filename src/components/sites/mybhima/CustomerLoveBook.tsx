"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { SM_REVIEWS, SM_SHOP_INFO } from "@/data/sm";

export function CustomerLoveBook() {
  const reviews = SM_REVIEWS;
  const [spread, setSpread] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSpread((prev) => (prev + 1) % 3);
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  const leftReview = reviews[spread % Math.max(reviews.length, 1)];
  const rightReview = reviews[(spread + 1) % Math.max(reviews.length, 1)];

  return (
    <section
      id="reviews-section"
      className="relative w-full overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FBF8F3]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="font-kaisei text-[32px] sm:text-[44px] lg:text-[48px] font-medium tracking-[-1.2px] leading-[1.1] text-[#091F2C]">
            Why Families Choose{" "}
            <span className="text-[#B8882D]">S.M. Jewellers</span>
          </h2>
          <p
            className="mt-2.5 text-[15px] italic text-[#8A7152]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {SM_SHOP_INFO.rating} / 5 Rated · {SM_SHOP_INFO.locationShort}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D6C3A0] bg-white px-4 py-1.5 text-[12px] font-medium text-[#3A0B16] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#B8882D]" />
            <span>{SM_SHOP_INFO.reviewSource}</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center gap-3 sm:gap-5 perspective-1600">
          <button
            type="button"
            onClick={() => setSpread((prev) => (prev - 1 + 3) % 3)}
            aria-label="Previous review"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C69B3A]/40 bg-white text-[#3A0B16] shadow hover:bg-[#F4ECE0] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid w-full max-w-[920px] grid-cols-1 md:grid-cols-2 rounded-[22px] bg-[#3A0B16] p-2.5 sm:p-3.5 shadow-[0_24px_56px_rgba(38,6,14,0.2)]">
            {/* Left Page */}
            <div className="relative flex min-h-[300px] sm:min-h-[340px] flex-col justify-between rounded-t-[16px] md:rounded-tr-none md:rounded-l-[16px] bg-[#FFFDF9] p-6 sm:p-8 border border-[#E6D3A7] md:border-r-[#D6BE90] shadow-[inset_-14px_0_24px_-18px_rgba(58,11,22,0.25)]">
              <div className="pointer-events-none absolute inset-2.5 rounded-[12px] border border-[#C69B3A]/35" />

              {spread === 0 ? (
                <div className="relative z-10 flex h-full flex-col items-center justify-center text-center py-6">
                  <Image
                    src="/sites/sm/images/sm-jewellers-logo.png"
                    alt="S.M. Jewellers"
                    width={130}
                    height={56}
                    className="h-14 w-auto object-contain mb-4"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8882D]">
                    {SM_SHOP_INFO.locationShort}
                  </p>
                  <h3 className="font-kaisei mt-2 text-[30px] font-medium text-[#3A0B16]">
                    Customer Love
                  </h3>
                  <p className="mt-2 max-w-[240px] text-[13px] text-[#6B5B4E]">
                    Trusted by Madurai families for transparent billing, 916 purity, and warm hospitality.
                  </p>
                </div>
              ) : (
                leftReview && (
                  <div className="relative z-10 flex h-full flex-col justify-between p-2">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < leftReview.rating
                                  ? "fill-[#C69B3A] text-[#C69B3A]"
                                  : "text-[#E5D8C8]"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4ECE0] text-[#3A0B16]">
                          <Heart className="h-4 w-4 fill-[#3A0B16]/15" />
                        </span>
                      </div>
                      <h3 className="font-fraunces mt-4 text-[24px] font-semibold text-[#3A0B16]">
                        {leftReview.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#241916]">
                        &ldquo;{leftReview.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#EFE5D7] pt-4">
                      <div>
                        <p className="font-semibold text-[15px] text-[#241916]">
                          {leftReview.author}
                        </p>
                        <p className="text-[12px] text-[#6B5B4E]">
                          {leftReview.occasion}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#FBF8F3] border border-[#E6D3A7] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B8882D]">
                        Justdial Verified
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Right Page */}
            <div className="relative flex min-h-[300px] sm:min-h-[340px] flex-col justify-between rounded-b-[16px] md:rounded-bl-none md:rounded-r-[16px] bg-[#FFFDF9] p-6 sm:p-8 border border-[#E6D3A7] md:border-l-0 shadow-[inset_14px_0_24px_-18px_rgba(58,11,22,0.22)]">
              <div className="pointer-events-none absolute inset-2.5 rounded-[12px] border border-[#C69B3A]/35" />
              {rightReview && (
                <div className="relative z-10 flex h-full flex-col justify-between p-2">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < rightReview.rating
                                ? "fill-[#C69B3A] text-[#C69B3A]"
                                : "text-[#E5D8C8]"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4ECE0] text-[#3A0B16]">
                        <Heart className="h-4 w-4 fill-[#3A0B16]/15" />
                      </span>
                    </div>
                    <h3 className="font-fraunces mt-4 text-[24px] font-semibold text-[#3A0B16]">
                      {rightReview.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#241916]">
                      &ldquo;{rightReview.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE5D7] pt-4">
                    <div>
                      <p className="font-semibold text-[15px] text-[#241916]">
                        {rightReview.author}
                      </p>
                      <p className="text-[12px] text-[#6B5B4E]">
                        {rightReview.occasion}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#FBF8F3] border border-[#E6D3A7] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B8882D]">
                      Justdial Verified
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSpread((prev) => (prev + 1) % 3)}
            aria-label="Next review"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C69B3A]/40 bg-white text-[#3A0B16] shadow hover:bg-[#F4ECE0] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2 text-[13px] font-medium text-[#6B5B4E]">
          <ShieldCheck className="h-4 w-4 text-[#B8882D]" />
          <a
            href={SM_SHOP_INFO.justdialUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#3A0B16] hover:underline transition"
          >
            {SM_SHOP_INFO.rating} / 5 Rated on Justdial · {SM_SHOP_INFO.locationShort}
          </a>
        </div>
      </div>
    </section>
  );
}
