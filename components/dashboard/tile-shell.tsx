"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TileShellProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const spring = {
  type: "spring",
  stiffness: 300,
  damping: 20
} as const;

export function TileShell({ children, className, delay = 0 }: TileShellProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay }}
      whileHover={{ scale: 1.015, y: -4 }}
      className={cn(
        "group relative overflow-hidden rounded-[28px] border border-white/8 bg-panel/80 shadow-tile backdrop-blur-xl will-change-transform",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.24),transparent)]"
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(89,216,255,0.16), transparent 40%, rgba(216,255,110,0.14))"
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-0 h-36 w-36 rounded-full bg-cyan/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.08] mix-blend-screen"
      />
      <div className="relative h-full">{children}</div>
    </motion.article>
  );
}
