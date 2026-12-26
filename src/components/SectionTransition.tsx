import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { RefObject } from "react";

interface SectionTransitionProps {
  colors: [string, string];
  containerRef?: RefObject<HTMLDivElement | null>;
}

/** A slim divider that draws itself in the next section's colours while scrolling. */
export default function SectionTransition({ colors: [primary, secondary], containerRef }: SectionTransitionProps) {
  const reduceMotion = useReducedMotion();
  const transitionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: transitionRef,
    offset: ["start end", "end start"],
  });
  const lineProgress = useSpring(useTransform(scrollYProgress, [0.05, 0.5], [0, 1]), {
    stiffness: 150,
    damping: 30,
    mass: 0.32,
    restDelta: 0.001,
  });

  return (
    <div ref={transitionRef} className="mx-auto w-full max-w-5xl px-4 py-4 sm:px-8 sm:py-6" aria-hidden="true">
      <div className="relative h-0.5 rounded-full bg-white/10">
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{
            scaleX: reduceMotion ? 1 : lineProgress,
            transformOrigin: "left",
            background: `linear-gradient(90deg, ${primary}, ${secondary})`,
          }}
        />
      </div>
    </div>
  );
}
