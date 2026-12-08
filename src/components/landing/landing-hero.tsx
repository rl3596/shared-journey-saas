import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnniversaryCounter from "@/components/anniversary-counter";

export default function LandingHero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Dusk wash — echoes the sunset backdrop inside the app. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-48 -z-10 h-[36rem] bg-gradient-to-b from-violet-200/70 via-rose-200/50 to-transparent blur-2xl dark:from-violet-900/40 dark:via-rose-900/20"
      />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-3 py-1 text-xs font-medium text-rose-600 dark:border-rose-900/60 dark:bg-zinc-900/60 dark:text-rose-300">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-rose-500" />
          For couples, families and close friends
        </p>

        <h1 className="mt-6 max-w-3xl text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
          A shared journal for{" "}
          <span className="bg-gradient-to-r from-violet-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            the people you keep.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Remember gives you and the people closest to you a private Space: a
          timeline of milestones, a map of everywhere you&apos;ve been, a
          schedule that works across time zones, and notes that arrive the
          moment they&apos;re written.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-colors hover:bg-rose-600"
          >
            Create your Space
            <ArrowRight className="size-4" />
          </Link>
          <a
            href="#tour"
            className="inline-flex items-center rounded-xl border border-zinc-300 bg-white/70 px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            See how it works
          </a>
        </div>

        <div className="mt-14">
          <AnniversaryCounter anniversaryDate="2023-02-14" />
          <p className="mt-3 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
            Live from the Home screen, with a sample couple. It counts by the
            calendar, so a month is a real month and anniversaries land on the
            right day.
          </p>
        </div>
      </div>
    </section>
  );
}
