/**
 * Ornate Royal Crest & Wordmark SVG for S.M. Jewellers (English only).
 */
export function RoyalCrestLogo({
  compact = false,
  tone = "dark-bg",
}: {
  compact?: boolean;
  tone?: "dark-bg" | "light-bg";
}) {
  const isLightBg = tone === "light-bg";

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0">
      <svg
        viewBox="0 0 84 68"
        className={compact ? "h-9 w-11 shrink-0" : "h-10 w-12 sm:h-12 sm:w-14 shrink-0"}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLightBg ? "#C9962B" : "#FFF1C1"} />
            <stop offset="45%" stopColor={isLightBg ? "#A67316" : "#D4AF37"} />
            <stop offset="100%" stopColor={isLightBg ? "#78500B" : "#8F6B1A"} />
          </linearGradient>
        </defs>
        {/* Crown */}
        <path
          d="M27 20 L31 10 L38 15 L42 6 L46 15 L53 10 L57 20 Z"
          fill="url(#crestGold)"
        />
        <circle cx="31" cy="8.5" r="1.6" fill={isLightBg ? "#C9962B" : "#FFF1C1"} />
        <circle cx="42" cy="4.5" r="2" fill={isLightBg ? "#C9962B" : "#FFF1C1"} />
        <circle cx="53" cy="8.5" r="1.6" fill={isLightBg ? "#C9962B" : "#FFF1C1"} />
        {/* Filigree wreath */}
        <path
          d="M12 46 C18 32, 26 26, 33 26 M72 46 C66 32, 58 26, 51 26"
          stroke="url(#crestGold)"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M8 51 C19 47, 29 48, 42 54 C55 48, 65 47, 76 51"
          stroke="url(#crestGold)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Inner medallion */}
        <circle
          cx="42"
          cy="35"
          r="12.5"
          fill={isLightBg ? "#78121E" : "#220206"}
          stroke="url(#crestGold)"
          strokeWidth="1.6"
        />
        <text
          x="42"
          y="39.5"
          textAnchor="middle"
          fill="#F5E6B3"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.8"
        >
          SM
        </text>
      </svg>
      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-display uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold truncate ${
            isLightBg ? "text-[#78121E]" : "text-gold-gradient"
          } ${compact ? "text-sm sm:text-base" : "text-sm sm:text-xl"}`}
        >
          S.M. Jewellers
        </span>
        {!compact && (
          <span
            className={`mt-1 text-xs uppercase tracking-[0.16em] sm:tracking-[0.28em] whitespace-nowrap ${
              isLightBg ? "text-[#6D5549]" : "text-[#E6DEC8]/80"
            }`}
          >
            Madurai &bull; Est. Heritage
          </span>
        )}
      </div>
    </div>
  );
}
