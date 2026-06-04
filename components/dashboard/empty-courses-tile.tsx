import { DatabaseZap } from "lucide-react";
import { TileShell } from "@/components/dashboard/tile-shell";

export function EmptyCoursesTile({ delay }: { delay?: number }) {
  return (
    <TileShell delay={delay}>
      <section className="flex h-full flex-col p-6">
        <header className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Course data
          </p>
          <DatabaseZap className="size-4 text-cyan" />
        </header>
        <div className="mt-8 space-y-4">
          <h2 className="font-mono text-lg text-white">Seed your courses table</h2>
          <p className="text-sm leading-6 text-body/75">
            The dashboard is connected, but the query returned zero rows. Add 3 to 4
            courses in Supabase to populate the dynamic bento cards.
          </p>
        </div>
      </section>
    </TileShell>
  );
}
