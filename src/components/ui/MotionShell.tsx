"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export function MotionShell({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sea-500 via-sun-400 to-coral-500"
      />
      {children}
    </MotionConfig>
  );
}
