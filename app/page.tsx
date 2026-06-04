import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { buildActivity } from "@/lib/activity";
import { ensureSeedCoursesForUser, getCoursesForUser } from "@/lib/course-seed";
import { getDisplayName } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { DashboardData } from "@/lib/types";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Seed only after auth so the default rows are owned by the signed-in user.
  const seedResult = await ensureSeedCoursesForUser(supabase, user);
  const { courses, errorMessage } = await getCoursesForUser(supabase, user.id);
  const primaryCourse = courses[0]?.title ?? "Advanced React Patterns";

  const dashboardData: DashboardData = {
    studentName: getDisplayName(user),
    lessonsAhead: 3,
    streakDays: 12,
    contributions: 182,
    nextSessionInMinutes: 40,
    nextSessionCourse: primaryCourse,
    nextSessionLesson: "Server components and rendering boundaries",
    activity: buildActivity()
  };

  return (
    <DashboardShell
      courses={courses}
      coursesError={errorMessage ?? seedResult.errorMessage}
      data={dashboardData}
    />
  );
}
