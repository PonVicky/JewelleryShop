/**
 * S.M. Jewellers Royal Crest & Wordmark Logo.
 */
export function RoyalCrestLogo({
  compact = false,
}: {
  compact?: boolean;
  tone?: "dark-bg" | "light-bg";
}) {
  return (
    <div className="inline-flex items-center min-w-0">
      <img
        src="/images/sm-jewellers-logo.png"
        alt="S.M. Jewellers"
        decoding="async"
        className={
          compact
            ? "h-10 sm:h-11 w-auto object-contain shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            : "h-12 sm:h-14 w-auto object-contain shrink-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        }
      />
    </div>
  );
}
