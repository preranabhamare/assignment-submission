import { TileShell } from "@/components/dashboard/tile-shell";

interface ActivityTileProps {
  activity: number[];
  contributions: number;
  delay?: number;
}

const shades = [
  "bg-white/[0.05]",
  "bg-[#273145]",
  "bg-[#335067]",
  "bg-[#4dbde1]",
  "bg-lime"
];

export function ActivityTile({
  activity,
  contributions,
  delay
}: ActivityTileProps) {
  return (
    <TileShell delay={delay} className="md:col-span-2 lg:col-span-2">
      <section className="flex h-full flex-col p-6 sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
              Activity
            </p>
            <h2 className="mt-4 font-mono text-xl text-white">Study consistency</h2>
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            28-week view
          </p>
        </header>

        <div className="mt-8 overflow-x-auto pb-2">
          <div className="grid w-max grid-flow-col grid-rows-7 gap-2">
            {activity.map((level, index) => (
              <span
                key={index}
                className={`size-3 rounded-[4px] ${shades[level] ?? shades[0]}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/8 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-muted">
            low
          </span>
          <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-cyan">
            medium
          </span>
          <span className="rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-lime">
            peak
          </span>
        </div>

        <footer className="mt-auto flex items-end justify-between gap-4 pt-8">
          <div>
            <p className="font-mono text-3xl text-white">{contributions}</p>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">
              contributions this year
            </p>
          </div>
          <p className="max-w-xs text-right text-sm text-body/70">
            Each square represents one day of study activity.
          </p>
        </footer>
      </section>
    </TileShell>
  );
}
