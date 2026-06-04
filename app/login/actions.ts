"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ensureSeedCoursesForUser } from "@/lib/course-seed";
import { checkRateLimit, clearRateLimit } from "@/lib/rate-limit";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AuthActionState {
  error: string | null;
  success: string | null;
}

function getField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function getClientIp() {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");

  return (
    forwardedFor?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"
  );
}

export async function signInAction(
  _previousState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = getField(formData, "email");
  const password = getField(formData, "password");

  if (!email || !password) {
    return {
      error: "Email and password are required.",
      success: null
    };
  }

  const normalizedEmail = email.toLowerCase();
  const clientIp = await getClientIp();
  const rateLimitKey = `sign-in:${clientIp}:${normalizedEmail}`;
  const rateLimit = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

  if (!rateLimit.allowed) {
    return {
      error: "Too many sign-in attempts. Try again later.",
      success: null
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password
  });

  if (error || !data.user) {
    return {
      error: "Invalid email or password.",
      success: null
    };
  }

  clearRateLimit(rateLimitKey);

  // Give first-time users something to see immediately after login.
  await ensureSeedCoursesForUser(supabase, data.user);
  redirect("/");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
