import type { ReactNode } from "react";

/** App-window chrome around each interactive preview on the landing page. */
export default function DemoFrame({
  title,
  interactive = true,
  children,
}: {
  title: string;
  interactive?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/30">
      <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          {title}
        </span>
        {interactive && (
          <span className="ml-auto rounded-full bg-rose-50 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
            Try it
          </span>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
