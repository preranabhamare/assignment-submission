"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CircleDot } from "lucide-react";
import { useEffect, useState } from "react";
import { TileShell } from "@/components/dashboard/tile-shell";

interface NextSessionTileProps {
  initialMinutes: number;
  course: string;
  lesson: string;
  delay?: number;
}

function formatTime(totalSeconds: number) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function NextSessionTile({
  initialMinutes,
  course,
  lesson,
  delay
}: NextSessionTileProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <TileShell delay={delay}>
      <section className="flex h-full flex-col p-6">
        <header className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Up next
          </p>
          <motion.span
            animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-lime"
          >
            <CircleDot className="size-3" />
            in progress
          </motion.span>
        </header>

        <div className="mt-10">
          <p className="font-mono text-4xl text-white">{formatTime(secondsLeft)}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">
            until next focus block
          </p>
        </div>

        <div className="mt-6 h-px bg-white/8" />

        <div className="mt-6 space-y-3">
          <h2 className="font-mono text-base text-white">{course}</h2>
          <p className="text-sm text-body/70">{lesson}</p>
        </div>

        <div className="mt-auto grid gap-3 pt-8">
          <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              session mode
            </p>
            <p className="mt-2 font-mono text-sm text-white">Focused study</p>
          </div>
        </div>
      </section>
    </TileShell>
  );
}
