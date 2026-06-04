function SkeletonTile({ className = "" }: { className?: string }) {
  return (
    <article
      className={`overflow-hidden rounded-[28px] border border-white/8 bg-panel/70 p-6 ${className}`}
    >
      <div className="animate-pulseSoft space-y-5">
        <div className="h-3 w-24 rounded-full bg-white/10" />
        <div className="h-10 w-4/5 rounded-2xl bg-white/10" />
        <div className="h-4 w-2/3 rounded-full bg-white/10" />
        <div className="h-24 rounded-[24px] bg-white/[0.05]" />
      </div>
    </article>
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[auto,1fr]">
      <aside className="hidden min-h-screen border-r border-white/8 bg-black/20 md:flex md:w-24 lg:w-72" />
      <main className="pb-28 md:pb-8">
        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 md:px-8 md:py-8">
          <div className="grid auto-rows-[minmax(250px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <SkeletonTile className="md:col-span-2 lg:col-span-2" />
            <SkeletonTile />
            <SkeletonTile />
            <SkeletonTile />
            <SkeletonTile />
            <SkeletonTile className="md:col-span-2 lg:col-span-2" />
            <SkeletonTile />
          </div>
        </section>
      </main>
    </div>
  );
}
