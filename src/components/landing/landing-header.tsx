import Link from "next/link";

export default function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-8 rounded-[10px] bg-gradient-to-br from-violet-500 via-rose-500 to-amber-400 shadow-md shadow-rose-500/30"
          />
          <span className="font-serif text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Remember
          </span>
        </Link>

        <nav
          aria-label="Page sections"
          className="hidden items-center gap-6 text-sm text-zinc-600 md:flex dark:text-zinc-400"
        >
          <a href="#tour" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Features
          </a>
          <a href="#privacy" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Privacy
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-rose-500 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-rose-600"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
