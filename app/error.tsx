"use client";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="w-full max-w-xl rounded-[32px] border border-white/10 bg-panel/80 p-8 shadow-glow backdrop-blur-xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
          Dashboard error
        </p>
        <h1 className="mt-5 font-mono text-3xl text-white">
          Dashboard render failed
        </h1>
        <p className="mt-4 text-sm leading-6 text-body/75">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full border border-lime/30 bg-lime/10 px-5 py-2 text-sm text-lime transition-transform hover:scale-[1.02]"
        >
          Retry render
        </button>
      </section>
    </main>
  );
}
