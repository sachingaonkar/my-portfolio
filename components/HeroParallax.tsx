"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode } from "react";

interface HeroParallaxProps {
  children: ReactNode;
}

export default function HeroParallax({
  children,
}: HeroParallaxProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 120,
    damping: 20,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 120,
    damping: 20,
  });

  function handleMouseMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateYValue =
      ((x / rect.width) - 0.5) * 10;

    const rotateXValue =
      ((y / rect.height) - 0.5) * -10;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformPerspective: 1000,
      }}
    >
      {children}
    </motion.div>
  );
}