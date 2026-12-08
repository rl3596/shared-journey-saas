/**
 * Feature flags, read from server-side environment variables. Flip one in
 * Vercel (Project → Settings → Environment Variables), then Redeploy — no code
 * change needed.
 */

/**
 * The public landing page at "/". On by default; set
 * LANDING_PAGE_ENABLED=false to turn it off, which restores the previous
 * behaviour ("/" sends visitors to /login, or to /home when signed in).
 */
export function isLandingPageEnabled(): boolean {
  return process.env.LANDING_PAGE_ENABLED !== "false";
}
