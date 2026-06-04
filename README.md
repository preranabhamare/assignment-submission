# Next-Gen Learning Dashboard

This project is a high-fidelity student dashboard prototype built for the Frontend Intern Challenge. It uses Next.js App Router, Tailwind CSS, Framer Motion, Lucide React, and Supabase-backed server data with Supabase authentication.

## Architecture

- `app/page.tsx` is a protected Server Component that reads the authenticated Supabase user, seeds default course rows for that user on first login, and then fetches only that user's `courses`.
- `app/login/page.tsx` provides the auth entry point for sign in.
- Motion-heavy interactions live in client components under `components/dashboard`.
- The layout preserves the terminal-inspired reference while upgrading it into a responsive bento grid with a desktop sidebar, tablet icon rail, and mobile bottom navigation.
- `app/loading.tsx` provides animated skeleton tiles while the route waits on Supabase.
- `app/error.tsx` handles unexpected render failures, while failed database calls degrade gracefully into an inline course error tile instead of crashing the page.
- `middleware.ts` refreshes Supabase auth cookies for SSR route protection.

## Server and Client Split

- Server-only work:
  - Supabase auth/session handling in [`lib/supabase/server.ts`](./lib/supabase/server.ts)
  - Protected course fetch and first-login seeding in [`lib/course-seed.ts`](./lib/course-seed.ts)
  - Route composition in [`app/page.tsx`](./app/page.tsx)
  - Auth server actions in [`app/login/actions.ts`](./app/login/actions.ts)
- Client-only work:
  - Framer Motion tile entrances, hover states, layout animations, and progress bar motion
  - Sidebar active-state highlight using `layoutId`
  - Countdown timer for the "Up Next" tile

