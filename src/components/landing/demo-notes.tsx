"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { StickyNote } from "lucide-react";

type Note = {
  id: number;
  who: string;
  initial: string;
  color: "amber" | "sky";
  body: string;
  unread: boolean;
};

const COLORS: Record<Note["color"], string> = {
  amber: "border-amber-300 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30",
  sky: "border-sky-300 bg-sky-50 dark:border-sky-900/60 dark:bg-sky-950/30",
};

// Same pulsing rose glow the real Space Notes board uses for unread notes.
const GLOW_PULSE = [
  "0 0 8px 0px rgba(244,63,94,0.45)",
  "0 0 18px 2px rgba(244,63,94,0.80)",
  "0 0 8px 0px rgba(244,63,94,0.45)",
];
const GLOW_NONE = "0 0 0px 0px rgba(244,63,94,0)";

const INCOMING = [
  "Found that little bookshop you liked — saved it to the map.",
  "Can we move Saturday an hour later?",
  "Picked up the prints from the photo shop!",
];

const START: Note[] = [
  { id: 1, who: "You", initial: "R", color: "amber", body: "Booked the table for Friday — 7pm.", unread: false },
  { id: 2, who: "Juliet", initial: "J", color: "sky", body: "Don’t forget the umbrella, it’s meant to rain.", unread: false },
];

/** Sample of Space Notes: a simulated live note that glows until read. */
export default function DemoNotes() {
  const [notes, setNotes] = useState<Note[]>(START);
  const [sent, setSent] = useState(0);
  const hasUnread = notes.some((n) => n.unread);

  const simulate = () => {
    const note: Note = {
      id: 100 + sent,
      who: "Juliet",
      initial: "J",
      color: "sky",
      body: INCOMING[sent % INCOMING.length],
      unread: true,
    };
    setSent((n) => n + 1);
    setNotes((prev) => [note, ...prev].slice(0, 5));
  };

  const markRead = (id: number) =>
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={simulate}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
        >
          Simulate: Juliet posts a note
        </button>
        <span
          role="img"
          aria-label={hasUnread ? "Space notes — unread" : "Space notes"}
          className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-white shadow-md"
        >
          <StickyNote className="size-5" />
          {hasUnread && (
            <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-900" />
          )}
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <AnimatePresence initial={false}>
          {notes.map((n) => (
            <motion.button
              key={n.id}
              type="button"
              layout
              onClick={() => markRead(n.id)}
              aria-label={n.unread ? `New note from ${n.who}: ${n.body}. Mark as read.` : undefined}
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                boxShadow: n.unread ? GLOW_PULSE : GLOW_NONE,
              }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                layout: { type: "spring", stiffness: 500, damping: 40 },
                boxShadow: n.unread
                  ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.5 },
                default: { duration: 0.2 },
              }}
              className={`block w-full rounded-xl border p-3 text-left ${COLORS[n.color]} ${
                n.unread ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex size-5 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-rose-500 text-[10px] font-bold text-white">
                  {n.initial}
                </span>
                <span className="font-medium text-zinc-700 dark:text-zinc-200">{n.who}</span>
                {n.unread && <span className="font-semibold text-red-500">• new</span>}
              </span>
              <span className="mt-1 block text-sm text-zinc-800 dark:text-zinc-100">{n.body}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
        Click a glowing note to mark it read.
      </p>
    </MotionConfig>
  );
}
