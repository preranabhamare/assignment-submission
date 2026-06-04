"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  ChartNoAxesColumn,
  Grid2x2,
  Layers3,
  LogOut,
  Settings,
  Trophy
} from "lucide-react";
import { useState } from "react";
import { signOutAction } from "@/app/login/actions";
import { cn } from "@/lib/utils";

const items = [
  { id: "dashboard", label: "Dashboard", short: "Home", icon: Grid2x2 },
  { id: "courses", label: "Courses", short: "Learn", icon: BookOpen },
  { id: "activity", label: "Activity", short: "Stats", icon: ChartNoAxesColumn },
  { id: "goals", label: "Goals", short: "Goals", icon: Trophy },
  { id: "settings", label: "Settings", short: "Prefs", icon: Settings }
];

const spring = {
  type: "spring",
  stiffness: 300,
  damping: 20
} as const;

interface SidebarNavProps {
  studentName: string;
}

export function SidebarNav({ studentName }: SidebarNavProps) {
  const [active, setActive] = useState("dashboard");

  return (
    <>
      <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:max-h-dvh md:flex-col md:border-r md:border-white/8 md:bg-black/20 md:backdrop-blur-xl lg:w-72 md:w-24">
        <div className="flex min-h-0 h-full flex-col gap-6 px-4 py-6 lg:gap-10 lg:px-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-white/[0.03] p-3">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(89,216,255,0.18),rgba(138,160,255,0.2))] text-cyan">
                <Layers3 className="size-4" />
              </span>
              <div className="hidden min-w-0 lg:block">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                  Student dashboard
                </p>
                <p className="truncate text-sm text-body/90">{studentName}</p>
              </div>
            </div>
            <div className="hidden lg:block">
              <p className="text-sm text-body/75">Courses, activity, and goals</p>
            </div>
          </div>

          <nav aria-label="Primary" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "relative flex h-14 items-center gap-3 overflow-hidden rounded-2xl px-4 text-left text-sm text-muted outline-none transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-lime/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-highlight"
                      transition={spring}
                      className="absolute inset-0 rounded-2xl border border-lime/30 bg-[linear-gradient(135deg,rgba(89,216,255,0.08),rgba(255,255,255,0.03))]"
                    />
                  ) : null}
                  <span className="relative z-10 flex size-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                    <Icon className="size-4" />
                  </span>
                  <span className="relative z-10 hidden lg:block">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <form action={signOutAction} className="shrink-0">
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-3 text-sm text-muted transition-colors hover:text-white lg:justify-start lg:px-4"
              aria-label="Sign out"
            >
              <span className="flex size-9 items-center justify-center rounded-xl border border-white/8 bg-black/20">
                <LogOut className="size-4" />
              </span>
              <span className="hidden lg:inline">Sign out</span>
            </button>
          </form>
        </div>
      </aside>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-4 bottom-4 z-50 md:hidden"
      >
        <div className="grid grid-cols-5 rounded-[24px] border border-white/10 bg-panel/90 p-2 shadow-glow backdrop-blur-xl">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className="relative flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] text-muted"
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-highlight-mobile"
                    transition={spring}
                    className="absolute inset-0 rounded-2xl border border-lime/30 bg-[linear-gradient(135deg,rgba(89,216,255,0.08),rgba(255,255,255,0.03))]"
                  />
                ) : null}
                <Icon className="relative z-10 size-4" />
                <span className="relative z-10">{item.short}</span>
              </button>
            );
          })}
        </div>
        <form action={signOutAction} className="mt-3">
          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-[20px] border border-white/10 bg-panel/90 text-sm text-muted backdrop-blur-xl"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </form>
      </nav>
    </>
  );
}
