"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6500] via-[#FF8533] to-[#FF6500] origin-left z-[9999] shadow-[0_1px_8px_rgba(255,101,0,0.6)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
