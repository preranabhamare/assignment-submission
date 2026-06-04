import type { User } from "@supabase/supabase-js";

export function getDisplayName(user: User) {
  const fullName = user.user_metadata.full_name;

  if (typeof fullName === "string" && fullName.trim().length > 0) {
    return fullName.trim();
  }

  const email = user.email ?? "Student";
  const prefix = email.split("@")[0]?.trim();

  if (!prefix) {
    return "Student";
  }

  // Turn common email handles like jane.doe into a readable fallback name.
  return prefix
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
