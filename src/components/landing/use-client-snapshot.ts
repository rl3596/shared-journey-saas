"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

// Captured once when this module loads in the browser, so it's stable for the
// life of the page (the demos only need "today", not a ticking clock).
const bootNow = Date.now();

/**
 * The browser's current time, or null during the server render and the first
 * hydration pass — so date-dependent demo content never causes a hydration
 * mismatch between the server's clock/zone and the visitor's.
 */
export function useClientNow(): number | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => bootNow,
    () => null,
  );
}

/** The visitor's IANA time zone, or null on the server. */
export function useViewerTimeZone(): string | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null,
  );
}
