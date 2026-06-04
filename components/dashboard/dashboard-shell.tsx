import { buildActivity } from "@/lib/activity";
import type { Course, DashboardData } from "@/lib/types";
import { ActivityTile } from "@/components/dashboard/activity-tile";
import { CourseTile } from "@/components/dashboard/course-tile";
import { CoursesErrorTile } from "@/components/dashboard/courses-error-tile";
import { EmptyCoursesTile } from "@/components/dashboard/empty-courses-tile";
import { HeroTile } from "@/components/dashboard/hero-tile";
import { NextSessionTile } from "@/components/dashboard/next-session-tile";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { StreakTile } from "@/components/dashboard/streak-tile";

interface DashboardShellProps {
  courses: Course[];
  coursesError: string | null;
  data: DashboardData;
}

export function DashboardShell({
  courses,
  coursesError,
  data
}: DashboardShellProps) {
  const activity = data.activity.length ? data.activity : buildActivity();
  const courseList = courses.slice(0, 4);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[auto,1fr]">
      <SidebarNav studentName={data.studentName} />

      <main className="relative pb-28 md:pb-8">
        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 md:px-8 md:py-8">
          <header className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/8 bg-panelStrong/60 p-4 shadow-tile backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
                Learning overview
              </p>
              <h2 className="mt-2 text-lg text-white sm:text-xl">
                Your courses, progress, and next study block in one place
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-body/80">
                {courseList.length} active courses
              </span>
              <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
                signed in
              </span>
            </div>
          </header>

          <div className="grid auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <HeroTile
              studentName={data.studentName}
              lessonsAhead={data.lessonsAhead}
              streakDays={data.streakDays}
              delay={0.05}
            />
            <StreakTile streakDays={data.streakDays} delay={0.1} />

            {coursesError ? (
              <CoursesErrorTile message={coursesError} delay={0.15} />
            ) : null}

            {!coursesError && courseList.length === 0 ? (
              <EmptyCoursesTile delay={0.15} />
            ) : null}

            {courseList.map((course, index) => (
              <CourseTile
                key={course.id}
                course={course}
                delay={0.15 + index * 0.06}
              />
            ))}

            <ActivityTile
              activity={activity}
              contributions={data.contributions}
              delay={0.4}
            />
            <NextSessionTile
              initialMinutes={data.nextSessionInMinutes}
              course={data.nextSessionCourse}
              lesson={data.nextSessionLesson}
              delay={0.46}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
