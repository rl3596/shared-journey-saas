"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  dayKeyInZone,
  eventInstantMs,
  formatDateInZone,
  formatTimeInZone,
  zoneAbbrev,
} from "@/lib/timezone";
import { useClientNow, useViewerTimeZone } from "./use-client-snapshot";

type Who = "you" | "joint" | "juliet";

/** Sample events, placed relative to today so the demo never looks stale. */
const SAMPLE = [
  { offset: 1, time: "19:00", tz: "America/New_York", title: "Dinner reservation", who: "joint" },
  { offset: 4, time: "09:30", tz: "America/New_York", title: "Morning run", who: "you" },
  { offset: 9, time: "15:00", tz: "Europe/Rome", title: "Call with the family", who: "joint" },
  { offset: 16, time: "11:00", tz: "America/New_York", title: "Museum day", who: "juliet" },
] as const satisfies readonly { offset: number; time: string; tz: string; title: string; who: Who }[];

const WHO: Record<Who, { label: string; chip: string; bar: string }> = {
  you: {
    label: "You",
    chip: "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
    bar: "border-l-rose-500",
  },
  joint: {
    label: "Joint",
    chip: "bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300",
    bar: "border-l-purple-500",
  },
  juliet: {
    label: "Juliet",
    chip: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
    bar: "border-l-blue-500",
  },
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type DemoEvent = { date: string; time: string; tz: string; title: string; who: Who };

function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function niceDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** The event's own time + zone, plus the visitor's local equivalent. */
function TimeLabel({ e, viewerTz }: { e: DemoEvent; viewerTz: string }) {
  const ms = eventInstantMs(e.date, e.time, e.tz);
  const own = formatTimeInZone(ms, e.tz);
  const mine = formatTimeInZone(ms, viewerTz);
  const differs = e.tz !== viewerTz && own !== mine;
  const shifted = dayKeyInZone(ms, viewerTz) !== e.date;
  return (
    <span className="flex flex-wrap items-baseline gap-x-1.5 text-xs">
      <span className="font-mono text-zinc-500 dark:text-zinc-400">
        {own} {zoneAbbrev(ms, e.tz)}
      </span>
      {differs && (
        <span className="font-medium text-rose-600 dark:text-rose-400">
          · {mine}
          {shifted ? `, ${formatDateInZone(ms, viewerTz)}` : ""} your time
        </span>
      )}
    </span>
  );
}

function EventRow({ e, viewerTz }: { e: DemoEvent; viewerTz: string }) {
  const w = WHO[e.who];
  return (
    <div
      className={`rounded-lg border border-l-4 border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900 ${w.bar}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <TimeLabel e={e} viewerTz={viewerTz} />
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${w.chip}`}>
          {w.label}
        </span>
      </div>
      <p className="mt-1 text-sm font-semibold">{e.title}</p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        {niceDate(e.date)}
        {e.who === "joint" ? " · You, Juliet" : ""}
      </p>
    </div>
  );
}

/** Sample of the Schedule: List ↔ Calendar with time-zone conversion. */
export default function DemoSchedule() {
  const now = useClientNow();
  const viewerTz = useViewerTimeZone();
  const [view, setView] = useState<"list" | "calendar">("list");
  const [monthOffset, setMonthOffset] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const today = useMemo(() => (now === null ? null : new Date(now)), [now]);

  const events = useMemo<DemoEvent[]>(() => {
    if (!today) return [];
    return SAMPLE.map((s) => ({
      date: ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + s.offset)),
      time: s.time,
      tz: s.tz,
      title: s.title,
      who: s.who,
    }));
  }, [today]);

  const month = useMemo(() => {
    if (!today) return null;
    const first = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
    const y = first.getFullYear();
    const m = first.getMonth();
    const cells: ({ date: string; day: number } | null)[] = [];
    for (let i = 0; i < first.getDay(); i++) cells.push(null);
    const days = new Date(y, m + 1, 0).getDate();
    for (let d = 1; d <= days; d++) cells.push({ date: ymd(new Date(y, m, d)), day: d });
    while (cells.length % 7 !== 0) cells.push(null);
    const label = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    return { cells, label };
  }, [today, monthOffset]);

  if (!today || !viewerTz || !month) {
    return (
      <div aria-hidden="true" className="h-80 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800/60" />
    );
  }

  const todayKey = ymd(today);
  const byDate = (d: string) => events.filter((e) => e.date === d);
  const pick = (v: "list" | "calendar") =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
      view === v
        ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-50"
        : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
          <button type="button" className={pick("list")} aria-pressed={view === "list"} onClick={() => setView("list")}>
            List
          </button>
          <button type="button" className={pick("calendar")} aria-pressed={view === "calendar"} onClick={() => setView("calendar")}>
            Calendar
          </button>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Converted to your zone: <span className="font-mono">{viewerTz}</span>
        </p>
      </div>

      {view === "list" ? (
        <div className="mt-4 space-y-2">
          {events.map((e) => (
            <EventRow key={e.title} e={e} viewerTz={viewerTz} />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => {
                setMonthOffset((o) => o - 1);
                setSelected(null);
              }}
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <ChevronLeft className="size-4" />
            </button>
            <p className="font-serif text-base font-semibold">{month.label}</p>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => {
                setMonthOffset((o) => o + 1);
                setSelected(null);
              }}
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] uppercase tracking-wide text-zinc-400">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {month.cells.map((cell, i) =>
              cell ? (
                <button
                  key={cell.date}
                  type="button"
                  onClick={() => setSelected(cell.date)}
                  aria-label={niceDate(cell.date)}
                  className={`flex min-h-14 flex-col gap-0.5 overflow-hidden rounded-md border p-1 text-left transition-colors ${
                    selected === cell.date
                      ? "border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/30"
                      : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                  }`}
                >
                  <span
                    className={`flex size-5 items-center justify-center rounded-full text-[11px] tabular-nums ${
                      cell.date === todayKey
                        ? "bg-rose-500 font-bold text-white"
                        : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {cell.day}
                  </span>
                  {byDate(cell.date).map((e) => (
                    <span
                      key={e.title}
                      className={`truncate rounded px-1 text-[9px] font-medium leading-4 ${WHO[e.who].chip}`}
                    >
                      {e.title}
                    </span>
                  ))}
                </button>
              ) : (
                <span key={`blank-${i}`} aria-hidden="true" />
              ),
            )}
          </div>

          <div className="mt-3">
            {selected ? (
              <>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {niceDate(selected)}
                </p>
                {byDate(selected).length ? (
                  <div className="space-y-2">
                    {byDate(selected).map((e) => (
                      <EventRow key={e.title} e={e} viewerTz={viewerTz} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Nothing planned for this day.</p>
                )}
              </>
            ) : (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Pick a day to see what&apos;s on it.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
