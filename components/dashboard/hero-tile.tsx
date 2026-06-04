import { Flame, Sparkles } from "lucide-react";
import { TileShell } from "@/components/dashboard/tile-shell";

interface HeroTileProps {
  studentName: string;
  lessonsAhead: number;
  streakDays: number;
  delay?: number;
}

export function HeroTile({
  studentName,
  lessonsAhead,
  streakDays,
  delay
}: HeroTileProps) {
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  })
    .format(new Date())
    .toUpperCase();

  return (
    <TileShell delay={delay} className="md:col-span-2 lg:col-span-2">
      <section className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-hero-mesh opacity-80"
        />
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
              Today&apos;s plan
            </p>
            <p className="mt-4 font-mono text-xs tracking-[0.24em] text-muted">
              {dateLabel}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-lime">
            <Sparkles className="size-3.5" />
            Synced
          </span>
        </header>

        <div className="space-y-5">
          <h1 className="max-w-2xl font-mono text-3xl leading-tight text-white sm:text-4xl lg:text-[44px]">
            Welcome back, {studentName}
            <span className="text-lime">_</span>
          </h1>
          <p className="max-w-xl text-sm text-body/75 sm:text-base">
            You are {lessonsAhead} lessons ahead this week and have kept your study
            streak intact.
          </p>
          <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
              <p className="font-mono text-2xl text-white">+{lessonsAhead}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-muted">
                ahead
              </p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
              <p className="font-mono text-2xl text-white">{streakDays}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-muted">
                day streak
              </p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
              <p className="font-mono text-2xl text-white">92%</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-muted">
                completed
              </p>
            </div>
          </div>
        </div>

        <footer className="flex flex-wrap items-center gap-4 border-t border-white/8 pt-5">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/8 bg-black/20 px-4 py-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-ember/12 text-ember">
              <Flame className="size-4" />
            </span>
            <div>
              <p className="font-mono text-xl text-white">{streakDays} days</p>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                current streak
              </p>
            </div>
          </div>
        </footer>
      </section>
    </TileShell>
  );
}
