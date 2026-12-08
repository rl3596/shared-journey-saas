import { EyeOff, PenLine, UserCheck } from "lucide-react";

const POINTS = [
  {
    Icon: EyeOff,
    title: "Invisible to everyone else",
    body: "A Space can only be seen by the people in it. Not friends of friends, not search, not anyone else on Remember.",
  },
  {
    Icon: UserCheck,
    title: "Friends first",
    body: "You can only invite people you’ve already connected with, so nobody lands in your Space uninvited.",
  },
  {
    Icon: PenLine,
    title: "Your words stay yours",
    body: "Only you can edit or delete what you wrote. Everyone keeps their own voice.",
  },
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="scroll-mt-16 border-t border-zinc-200 bg-white py-20 sm:py-28 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-rose-500">
            Private by design
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Built for the people you trust
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            These rules are enforced by the database itself, not just hidden in
            the app.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POINTS.map(({ Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950/50"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
