"use client";

import { useState } from "react";

type Album = {
  id: number;
  title: string;
  when: string;
  place: string;
  photos: number;
  cover: string;
  x: number;
  y: number;
};

// Covers are gradient placeholders; x/y place each album on the sketch map.
const ALBUMS: Album[] = [
  { id: 1, title: "Verona weekend", when: "Apr 2024", place: "Verona, Italy", photos: 38, cover: "from-amber-400 to-rose-500", x: 170, y: 112 },
  { id: 2, title: "Riverside walk", when: "Jun 2024", place: "Along the Adige", photos: 21, cover: "from-violet-500 to-blue-500", x: 352, y: 250 },
  { id: 3, title: "Harbor lights", when: "Sep 2024", place: "Old harbour", photos: 54, cover: "from-teal-600 to-lime-500", x: 648, y: 298 },
  { id: 4, title: "First picnic", when: "May 2023", place: "Giardino park", photos: 12, cover: "from-rose-500 to-violet-500", x: 256, y: 318 },
];

const PIN = "M0,0 C-6,-10 -16,-16 -16,-27 A16,16 0 1,1 16,-27 C16,-16 6,-10 0,0 Z";

/** Sample of the Gallery: cover grid ↔ map of albums as pins. */
export default function DemoGallery() {
  const [view, setView] = useState<"grid" | "map">("grid");
  const [picked, setPicked] = useState(ALBUMS[0].id);
  const album = ALBUMS.find((a) => a.id === picked) ?? ALBUMS[0];

  const tab = (v: "grid" | "map") =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
      view === v
        ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-50"
        : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
    }`;

  return (
    <div>
      <div className="inline-flex rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
        <button type="button" className={tab("grid")} aria-pressed={view === "grid"} onClick={() => setView("grid")}>
          Grid
        </button>
        <button type="button" className={tab("map")} aria-pressed={view === "map"} onClick={() => setView("map")}>
          Map
        </button>
      </div>

      {view === "grid" ? (
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {ALBUMS.map((a) => (
            <div
              key={a.id}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br ${a.cover}`}
            >
              <span className="absolute right-2 top-2 rounded-full bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white">
                {a.photos}
              </span>
              <span className="absolute bottom-2 left-2.5 text-sm font-semibold text-white drop-shadow">
                {a.title}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <svg viewBox="0 0 800 400" role="group" aria-label="Albums plotted on a map" className="block h-auto w-full">
              <rect width="800" height="400" className="fill-zinc-100 dark:fill-zinc-800/60" />
              <path
                d="M0 80H800M0 160H800M0 240H800M0 320H800M100 0V400M200 0V400M300 0V400M400 0V400M500 0V400M600 0V400M700 0V400"
                className="stroke-zinc-200 dark:stroke-zinc-700/60"
                strokeWidth="1"
              />
              <path d="M660 400 C660 332, 720 300, 820 294 L820 400 Z" className="fill-sky-400/20" />
              <path
                d="M200 292 C232 264, 302 268, 322 300 C338 330, 300 358, 256 353 C212 348, 186 318, 200 292 Z"
                className="fill-lime-500/20"
              />
              <path
                d="M-20 40 C120 92, 90 182, 240 216 C360 245, 430 252, 520 289 C600 320, 700 316, 820 300"
                fill="none"
                className="stroke-sky-400/30"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M0 150 L800 126 M424 0 L472 400 M118 400 L182 0"
                fill="none"
                className="stroke-zinc-300 dark:stroke-zinc-700"
                strokeWidth="2"
              />
              {ALBUMS.map((a) => {
                const on = a.id === picked;
                return (
                  <g
                    key={a.id}
                    transform={`translate(${a.x},${a.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${a.title}, ${a.place}`}
                    aria-pressed={on}
                    onClick={() => setPicked(a.id)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        setPicked(a.id);
                      }
                    }}
                    className="group cursor-pointer outline-none"
                  >
                    {on && (
                      <circle
                        cx="0"
                        cy="-27"
                        r="20"
                        fill="none"
                        strokeWidth="2"
                        className="stroke-rose-500 motion-safe:animate-ping"
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                      />
                    )}
                    <path
                      d={PIN}
                      className={`transition-colors ${
                        on ? "fill-rose-500" : "fill-zinc-400 group-hover:fill-rose-400 group-focus-visible:fill-rose-400 dark:fill-zinc-500"
                      }`}
                    />
                    <circle cx="0" cy="-27" r="5.5" className="fill-white dark:fill-zinc-900" />
                    <text
                      x="0"
                      y="18"
                      textAnchor="middle"
                      className={`font-mono text-[11px] ${
                        on ? "fill-zinc-900 font-semibold dark:fill-zinc-50" : "fill-zinc-500 dark:fill-zinc-400"
                      }`}
                    >
                      {a.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
            <span aria-hidden="true" className={`h-12 w-16 shrink-0 rounded-lg bg-gradient-to-br ${album.cover}`} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{album.title}</p>
              <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                {album.place} · {album.when} · {album.photos} photos
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
