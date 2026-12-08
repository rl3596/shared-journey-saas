/** Sample of Our Journey: one milestone, a comment from each person. */
export default function DemoJourney() {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
        February 14, 2023
      </p>
      <p className="mt-1 font-serif text-xl font-semibold">Saying it out loud</p>

      <div className="mt-4 space-y-2.5">
        <figure className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/50 dark:bg-rose-950/20">
          <figcaption className="flex items-center gap-2 text-sm">
            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-amber-400 text-xs font-bold text-white">
              R
            </span>
            <span className="font-semibold">Romeo</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">his side</span>
          </figcaption>
          <blockquote className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            I&apos;d been working up to it all evening, and when the moment
            finally came I almost talked myself out of it.
          </blockquote>
        </figure>

        <figure className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <figcaption className="flex items-center gap-2 text-sm">
            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-bold text-white">
              J
            </span>
            <span className="font-semibold">Juliet</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">her side</span>
          </figcaption>
          <blockquote className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            I could tell he was building up to something, so I kept changing
            the subject. It didn&apos;t help.
          </blockquote>
        </figure>
      </div>
    </div>
  );
}
