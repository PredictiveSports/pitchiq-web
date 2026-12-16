// Which site this build is, and where it sends coaches. `main` builds prod for
// GitHub Pages; the `alpha` branch builds with NEXT_PUBLIC_SITE_ENV=alpha for
// Cloudflare Pages at pitchiq.alpha.predictivesports.io. Each points at the
// team console of its own environment. NEXT_PUBLIC_TEAMS_CONSOLE_URL overrides
// it, for a console running locally.

export const IS_ALPHA = process.env.NEXT_PUBLIC_SITE_ENV === "alpha";

/**
 * Whether coaches can sign up for a team today. Alpha always can. Prod can't
 * until teams launch there (the prod console deployed, `TEAMS_ENABLED` on the
 * prod API, Stripe live, AASA), so until then the coach buttons ask for early
 * access by email instead. Flip it with NEXT_PUBLIC_TEAMS_LIVE=true in
 * `.github/workflows/deploy.yml`.
 */
export const TEAMS_LIVE = IS_ALPHA || process.env.NEXT_PUBLIC_TEAMS_LIVE === "true";

const DEFAULT_CONSOLE_URL = IS_ALPHA ? "https://teams.alpha.predictivesports.io" : "https://teams.predictivesports.io";

export const CONSOLE_URL = (process.env.NEXT_PUBLIC_TEAMS_CONSOLE_URL ?? DEFAULT_CONSOLE_URL).replace(/\/+$/, "");

/** Coach sign-up. Adults only; players join in the app with a team code. */
export const COACH_SIGNUP_URL = `${CONSOLE_URL}/signup/`;

/**
 * Coach sign-up while teams are live, `null` before then. Read it on the server
 * and pass it down: client code must not import this file, or the console URL
 * ships in the JS even when it's off (unset env vars aren't inlined, so the
 * dead branch can't be dropped).
 */
export const LIVE_COACH_SIGNUP_URL: string | null = TEAMS_LIVE ? COACH_SIGNUP_URL : null;
