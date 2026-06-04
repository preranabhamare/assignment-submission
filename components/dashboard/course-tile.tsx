import { ArrowUpRight } from "lucide-react";
import { CourseIcon } from "@/lib/icons";
import type { Course } from "@/lib/types";
import { CourseProgress } from "@/components/dashboard/course-progress";
import { TileShell } from "@/components/dashboard/tile-shell";

interface CourseTileProps {
  course: Course;
  delay?: number;
}

export function CourseTile({ course, delay }: CourseTileProps) {
  const status =
    course.progress >= 80
      ? "Nearly complete"
      : course.progress >= 50
        ? "In progress"
        : "Needs attention";

  return (
    <TileShell delay={delay}>
      <section className="flex h-full flex-col p-6">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-panel-mesh opacity-80"
        />
        <header className="flex items-start justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Active course
          </p>
          <span className="flex size-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan">
            <CourseIcon name={course.icon_name} className="size-4" />
          </span>
        </header>

        <div className="mt-10 flex flex-1 flex-col">
          <h2 className="max-w-[18rem] font-mono text-lg leading-snug text-white">
            {course.title}
          </h2>
          <div className="mt-4 inline-flex w-fit items-center rounded-full border border-white/8 bg-black/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-body/80">
            {status}
          </div>
          <p className="mt-3 text-sm text-body/70">
            Keep going from the last completed lesson.
          </p>
          <div className="mt-auto pt-8">
            <CourseProgress value={course.progress} />
          </div>
        </div>

        <footer className="mt-6 flex items-center justify-between border-t border-white/8 pt-5 text-[11px] uppercase tracking-[0.24em] text-muted">
          <span>Live course data</span>
          <ArrowUpRight className="size-3.5" />
        </footer>
      </section>
    </TileShell>
  );
}
