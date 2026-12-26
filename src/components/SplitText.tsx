import { motion } from "motion/react";
import { SIGNATURE_EASE } from "../utils/math";

interface SplitTextProps {
  text: string;
  mode?: "word" | "char";
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  immediate?: boolean;
  ready?: boolean;
}

/**
 * Word-by-word or character-by-character text splitting reveal (Items 3, 5, 6).
 */
export function SplitText({
  text,
  mode = "word",
  className = "",
  delay = 0,
  stagger,
  as = "p",
  immediate = false,
  ready = true,
}: SplitTextProps) {
  const Tag = as;
  const step = stagger ?? (mode === "char" ? 0.028 : 0.05);

  if (mode === "char") {
    const words = text.split(/\s+/).filter(Boolean);

    return (
      <Tag aria-label={text} className={className}>
        {words.map((word, wIdx) => {
          const baseIdx = words
            .slice(0, wIdx)
            .reduce((sum, prev) => sum + prev.length, 0);
          return (
            <span key={wIdx} className="inline-block whitespace-nowrap me-[0.26em] last:me-0">
              {word.split("").map((char, cIdx) => {
                const idx = baseIdx + cIdx;
                return (
                <motion.span
                  key={cIdx}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ opacity: 0, y: 24, rotateX: 35 }}
                  {...(immediate
                    ? {
                        animate: ready
                          ? { opacity: 1, y: 0, rotateX: 0 }
                          : { opacity: 0, y: 24, rotateX: 35 },
                      }
                    : {
                        whileInView: { opacity: 1, y: 0, rotateX: 0 },
                        viewport: { once: true, amount: 0.2 },
                      })}
                  transition={{
                    duration: 0.72,
                    delay: delay + idx * step,
                    ease: SIGNATURE_EASE,
                  }}
                >
                  {char}
                </motion.span>
                );
              })}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag aria-label={text} className={className}>
      {text
        .split(/\s+/)
        .filter(Boolean)
        .map((word, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="inline-block me-[0.26em] last:me-0"
            initial={{ opacity: 0, y: 20 }}
            {...(immediate
              ? { animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 } }
              : {
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: 0.75,
              delay: delay + i * step,
              ease: SIGNATURE_EASE,
            }}
          >
            {word}
          </motion.span>
        ))}
    </Tag>
  );
}
