"use client";

import { motion } from "framer-motion";
import React from "react";

export default function AnimatedCard({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  const fromX = index % 2 === 0 ? 40 : -40;

  return (
    <motion.div
      initial={{ opacity: 0, x: fromX }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{
        scale: 1.05,
        rotateY: index % 2 === 0 ? -6 : 6,
        rotateX: 2,
      }}
      transition={{
        delay: index * 0.5, // ⏱️ كل كارت يتأخر 1 ثانية
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        stiffness: 200,
        damping: 18,
      }}
      viewport={{ once: true }}
      style={{
        willChange: "transform, opacity",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}
