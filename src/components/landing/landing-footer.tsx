import Link from "next/link";

export default function LandingFooter() {
  return (
    <footer className="border-t border-zinc-200 py-12 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-7 rounded-[9px] bg-gradient-to-br from-violet-500 via-rose-500 to-amber-400"
            />
            <span className="font-serif text-lg font-semibold">Remember</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-zinc-500 dark:text-zinc-400">
            A shared journal for the people you keep.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <a href="#tour" className="hover:text-zinc-900 dark:hover:text-zinc-100">Features</a>
          <a href="#privacy" className="hover:text-zinc-900 dark:hover:text-zinc-100">Privacy</a>
          <Link href="/login" className="hover:text-zinc-900 dark:hover:text-zinc-100">Log in</Link>
          <Link href="/register" className="hover:text-zinc-900 dark:hover:text-zinc-100">Sign up</Link>
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 px-5 text-xs text-zinc-400 sm:flex-row sm:justify-between sm:px-6">
        <p>© 2026 Remember</p>
        <p>Built with Next.js, Supabase and Vercel</p>
      </div>
    </footer>
  );
}
