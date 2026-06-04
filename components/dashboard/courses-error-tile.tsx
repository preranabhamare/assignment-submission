import { AlertTriangle } from "lucide-react";
import { TileShell } from "@/components/dashboard/tile-shell";

interface CoursesErrorTileProps {
  message: string;
  delay?: number;
}

export function CoursesErrorTile({ message, delay }: CoursesErrorTileProps) {
  return (
    <TileShell delay={delay}>
      <section className="flex h-full flex-col p-6">
        <header className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Course data
          </p>
          <AlertTriangle className="size-4 text-amber-300" />
        </header>
        <div className="mt-8 space-y-4">
          <h2 className="font-mono text-lg text-white">Supabase connection unavailable</h2>
          <p className="text-sm leading-6 text-body/75">{message}</p>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Add SUPABASE_URL and SUPABASE_ANON_KEY, then seed the courses table.
          </p>
        </div>
      </section>
    </TileShell>
  );
}
