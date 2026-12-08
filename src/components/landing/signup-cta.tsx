import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Closing call to action. A plain GET form: submitting sends the visitor to
 * /register?email=…, where the sign-up form arrives pre-filled. Works without
 * JavaScript.
 */
export default function SignupCta() {
  return (
    <section id="signup" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-rose-500 to-amber-400 px-6 py-14 text-white shadow-2xl shadow-rose-500/20 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-white/20 blur-3xl"
          />
          <h2 className="max-w-xl text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Interested? Try it out today!
          </h2>
          <p className="mt-4 max-w-lg text-lg text-white/90">
            Create your account and your first Space in under a minute, then
            invite the people you want in it.
          </p>

          <form action="/register" method="get" className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="cta-email" className="sr-only">
              Email address
            </label>
            <input
              id="cta-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-xl border border-white/30 bg-white/95 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:ring-4 focus:ring-white/40"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Sign up
              <ArrowRight className="size-4" />
            </button>
          </form>

          <p className="mt-4 text-sm text-white/85">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold underline underline-offset-4 hover:text-white">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
