"use client";

import { motion } from "framer-motion";
import { useActionState } from "react";
import { LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import {
  signInAction,
  type AuthActionState
} from "@/app/login/actions";

const initialState: AuthActionState = {
  error: null,
  success: null
};

function SubmitButton({
  children,
  pending
}: {
  children: React.ReactNode;
  pending: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-5 text-sm font-medium text-lime transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}

function Status({ state }: { state: AuthActionState }) {
  if (state.error) {
    return <p className="text-sm text-rose-300">{state.error}</p>;
  }

  if (state.success) {
    return <p className="text-sm text-lime">{state.success}</p>;
  }

  return null;
}

export function AuthForm() {
  const [signInState, signInFormAction, signInPending] = useActionState(
    signInAction,
    initialState
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.08 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel/85 p-6 shadow-tile backdrop-blur-xl sm:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-panel-mesh opacity-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.08] mix-blend-screen"
      />

      <div className="relative">
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold leading-tight text-white">
            Sign in
          </h1>
          <p className="text-sm leading-6 text-body/75">
            Use your account email and password to continue.
          </p>
        </header>

        <form action={signInFormAction} className="mt-8 space-y-4">
          <label className="block space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-muted">
              Email
            </span>
            <span className="flex h-14 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 transition-colors focus-within:border-cyan/35">
              <Mail className="size-4 text-muted" />
              <input
                name="email"
                type="email"
                required
                className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-muted"
                placeholder="student@example.com"
              />
            </span>
          </label>

          <label className="block space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-muted">
              Password
            </span>
            <span className="flex h-14 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 transition-colors focus-within:border-cyan/35">
              <LockKeyhole className="size-4 text-muted" />
              <input
                name="password"
                type="password"
                required
                className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-muted"
                placeholder="********"
              />
            </span>
          </label>

          <Status state={signInState} />
          <div className="border-t border-white/8 pt-4">
            <SubmitButton pending={signInPending}>Sign in</SubmitButton>
          </div>
        </form>
      </div>
    </motion.section>
  );
}
