import { Flame } from "lucide-react";
import { TileShell } from "@/components/dashboard/tile-shell";

interface StreakTileProps {
  streakDays: number;
  delay?: number;
}

export function StreakTile({ streakDays, delay }: StreakTileProps) {
  return (
    <TileShell delay={delay}>
      <section className="flex h-full flex-col p-6">
        <header className="flex items-start justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Current streak
          </p>
          <Flame className="size-4 text-ember" />
        </header>
        <div className="mt-8">
          <p className="font-mono text-5xl text-lime">{streakDays}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">
            day streak
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {Array.from({ length: Math.max(streakDays, 14) }).map((_, index) => (
            <span
              key={index}
              className={`h-2.5 w-2.5 rounded-[3px] ${
                index < streakDays
                  ? index === streakDays - 1
                    ? "bg-lime shadow-[0_0_12px_rgba(216,255,110,0.55)]"
                    : "bg-white/35"
                  : "bg-white/8"
              }`}
            />
          ))}
        </div>
        <div className="mt-auto pt-8">
          <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
            <p className="font-mono text-sm text-white">On schedule</p>
            <p className="mt-2 text-sm leading-6 text-body/70">
              You have opened the dashboard and studied on schedule this week.
            </p>
          </div>
        </div>
      </section>
    </TileShell>
  );
}
