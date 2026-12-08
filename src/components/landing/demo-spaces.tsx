"use client";

import { useState } from "react";
import {
  Bell,
  Calendar,
  Check,
  ChevronsUpDown,
  Heart,
  Home,
  Images,
  UserPlus,
  Users,
  X,
} from "lucide-react";

type DemoSpace = { id: string; name: string; initial: string; unread: boolean };

const START: DemoSpace[] = [
  { id: "rj", name: "Romeo & Juliet", initial: "R", unread: false },
  { id: "trip", name: "Trip Crew", initial: "T", unread: true },
  { id: "family", name: "Family", initial: "F", unread: false },
];

const NAV = [
  { label: "Home", Icon: Home },
  { label: "Journey", Icon: Heart },
  { label: "Gallery", Icon: Images },
  { label: "Schedule", Icon: Calendar },
];

/** Sample of the app shell: Space switcher with unread dots + the bell. */
export default function DemoSpaces() {
  const [spaces, setSpaces] = useState(START);
  const [activeId, setActiveId] = useState("rj");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [bellSeen, setBellSeen] = useState(false);
  const [request, setRequest] = useState<"pending" | "accepted" | "declined">(
    "pending",
  );

  const active = spaces.find((s) => s.id === activeId) ?? spaces[0];
  const otherUnread = spaces.some((s) => s.unread && s.id !== activeId);

  const switchTo = (id: string) => {
    setActiveId(id);
    setSpaces((prev) =>
      prev.map((s) => (s.id === id ? { ...s, unread: false } : s)),
    );
    setMenuOpen(false);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
      {/* Sidebar */}
      <div className="rounded-xl border border-zinc-200 p-2.5 dark:border-zinc-800">
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Switch space"
            className="flex w-full items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <span className="relative flex size-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-rose-400 to-amber-400 text-xs font-bold text-white">
              {active.initial}
              {!menuOpen && otherUnread && (
                <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-900" />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">
              {active.name}
            </span>
            <ChevronsUpDown className="size-3.5 shrink-0 text-zinc-400" />
          </button>

          {menuOpen && (
            <div className="absolute inset-x-0 top-full z-10 mt-1.5 rounded-xl border border-zinc-200 bg-white p-1 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
              {spaces.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => switchTo(s.id)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-rose-400 to-amber-400 text-[10px] font-bold text-white">
                    {s.initial}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{s.name}</span>
                  {s.unread && s.id !== activeId && (
                    <span
                      role="img"
                      aria-label="New notes"
                      className="size-2 shrink-0 rounded-full bg-red-500"
                    />
                  )}
                  {s.id === activeId && (
                    <Check className="size-3.5 shrink-0 text-rose-500" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <ul className="mt-3 space-y-0.5">
          {NAV.map(({ label, Icon }, i) => (
            <li
              key={label}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${
                i === 0
                  ? "bg-rose-50 font-medium text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              <Icon className="size-3.5" />
              {label}
            </li>
          ))}
          <li aria-hidden="true" className="my-1.5 border-t border-zinc-200 dark:border-zinc-800" />
          <li className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <Users className="size-3.5" />
            Friends
          </li>
        </ul>
      </div>

      {/* Main */}
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Active space
            </p>
            <p className="font-serif text-xl font-semibold">{active.name}</p>
          </div>
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={bellOpen}
            onClick={() => {
              setBellOpen((o) => !o);
              setBellSeen(true);
            }}
            className="relative flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            <Bell className="size-4" />
            {!bellSeen && request === "pending" && (
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-red-500" />
            )}
          </button>
        </div>

        {bellOpen ? (
          <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/50 dark:bg-rose-950/20">
            {request === "pending" ? (
              <div className="flex gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-rose-500 text-xs font-bold text-white">
                  B
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">Benvolio</span> sent you a
                    friend request
                  </p>
                  <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400">
                    &ldquo;Let&apos;s connect on Remember!&rdquo;
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setRequest("accepted")}
                      className="inline-flex items-center gap-1 rounded-md bg-rose-500 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-rose-600"
                    >
                      <UserPlus className="size-3.5" />
                      Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setRequest("declined")}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-white dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <X className="size-3.5" />
                      Decline
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="size-4" />
                {request === "accepted"
                  ? "You and Benvolio are now friends."
                  : "Request declined."}
              </p>
            )}
          </div>
        ) : (
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            {otherUnread
              ? "“Trip Crew” has a new note — open the space switcher to find it."
              : "You’re all caught up."}
          </p>
        )}
      </div>
    </div>
  );
}
