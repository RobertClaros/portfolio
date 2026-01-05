"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MotionFadeProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function MotionFade({
  children,
  delay = 0,
  className = "",
}: MotionFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
