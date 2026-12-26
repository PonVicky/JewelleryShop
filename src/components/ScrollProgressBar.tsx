import { motion, useScroll, useSpring } from "motion/react";

/**
 * Scroll-tracked golden progress bar pinned at top of viewport (Item 2: Scroll tracking).
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] bg-gradient-to-r from-[#8B1427] via-[#D4AF37] to-[#FFF2C6] pointer-events-none"
    />
  );
}
