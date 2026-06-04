import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Course } from "@/lib/types";

const defaultCourses = [
  { title: "Advanced React Patterns", progress: 75, icon_name: "cpu" },
  { title: "Distributed Databases", progress: 48, icon_name: "database" },
  { title: "Type Theory and Compilers", progress: 92, icon_name: "braces" },
  { title: "Machine Learning Systems", progress: 63, icon_name: "brain" }
] as const;

export async function ensureSeedCoursesForUser(
  supabase: SupabaseClient,
  user: Pick<User, "id">
) {
  const { count, error: countError } = await supabase
    .from("courses")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  if (countError) {
    return {
      errorMessage: countError.message
    };
  }

  if ((count ?? 0) > 0) {
    return {
      errorMessage: null
    };
  }

  // Keep the demo courses user-owned so row-level security rules still apply.
  const { error: insertError } = await supabase.from("courses").insert(
    defaultCourses.map((course) => ({
      ...course,
      user_id: user.id
    }))
  );

  return {
    errorMessage: insertError?.message ?? null
  };
}

export async function getCoursesForUser(
  supabase: SupabaseClient,
  userId: string
): Promise<{
  courses: Course[];
  errorMessage: string | null;
}> {
  const { data, error } = await supabase
    .from("courses")
    .select("id,title,progress,icon_name,created_at,user_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  return {
    courses: (data ?? []) as Course[],
    errorMessage: error?.message ?? null
  };
}
