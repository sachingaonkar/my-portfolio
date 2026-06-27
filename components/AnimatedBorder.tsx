"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AnimatedBorder({
  children,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
      }}
      className="relative rounded-3xl overflow-hidden"
    >
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -inset-1 bg-gradient-to-r
        from-cyan-400
        via-blue-500
        to-violet-500"
      />

      <div className="relative rounded-3xl bg-[#08111f] p-[1px]">
        <div className="rounded-3xl bg-[#08111f]">
          {children}
        </div>
      </div>
    </motion.div>
  );
}