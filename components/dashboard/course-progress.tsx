"use client";

import { motion } from "framer-motion";

interface CourseProgressProps {
  value: number;
}

export function CourseProgress({ value }: CourseProgressProps) {
  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-end justify-between gap-4">
        <p className="font-mono text-3xl text-white">{value}%</p>
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
          complete
        </p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/8">
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: Math.min(Math.max(value / 100, 0), 1) }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.15 }}
          className="block h-full origin-left rounded-full bg-[linear-gradient(90deg,rgba(89,216,255,0.9),rgba(216,255,110,0.95))]"
        />
      </div>
    </div>
  );
}
