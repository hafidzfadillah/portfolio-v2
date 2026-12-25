// Shared by the admin API routes: password check + GitHub contents API.
// Env: ADMIN_PASSWORD, GITHUB_TOKEN (contents:write), GITHUB_REPO ("owner/name"), GITHUB_BRANCH (default "main").
import { createHash, timingSafeEqual } from "node:crypto"

const digest = (s: string) => createHash("sha256").update(s).digest()

// shortcut: counters live in per-instance memory, so serverless instances don't share them; move to KV if abused.
const MAX_FAILS = 5
const WINDOW_MS = 15 * 60 * 1000
const fails = new Map<string, { count: number; reset: number }>()

/** Returns an error Response when the caller is rate limited or has the wrong password, else null. */
export function guard(req: Request): Response | null {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
  const now = Date.now()
  const entry = fails.get(ip)
  if (entry && now > entry.reset) fails.delete(ip)
  const current = fails.get(ip)
  if (current && current.count >= MAX_FAILS) return fail("Too many attempts. Try again in 15 minutes.", 429)

  const pw = process.env.ADMIN_PASSWORD
  if (pw && timingSafeEqual(digest(req.headers.get("x-admin-password") ?? ""), digest(pw))) {
    fails.delete(ip)
    return null
  }
  fails.set(ip, { count: (current?.count ?? 0) + 1, reset: current?.reset ?? now + WINDOW_MS })
  return fail("Wrong password", 401)
}

export const branch = () => process.env.GITHUB_BRANCH ?? "main"

export function github(path: string, query = "", init: RequestInit = {}) {
  const { GITHUB_TOKEN, GITHUB_REPO } = process.env
  return fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${path}${query}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
  })
}

export const fail = (message: string, status: number) => Response.json({ error: message }, { status })
