# PitchIQ

Landing page and App Store support/legal pages for PitchIQ — the training tool
that helps catchers and pitchers think one pitch ahead.

Live at [pitchiq.predictivesports.io](https://pitchiq.predictivesports.io)

## Pages

| Route      | Purpose                                                                 |
| ---------- | ----------------------------------------------------------------------- |
| `/`        | Landing page                                                            |
| `/support` | Support URL filed in App Store Connect (required, must stay reachable)  |
| `/privacy` | Privacy Policy URL filed in App Store Connect (required)                |
| `/terms`   | Terms of Service — linked from the in-app paywall and sign-up screen    |
| `/parents` | COPPA notice for parents / Adult Sponsors of under-13 players           |
| `/coaches` | Team plans for coaches; "Start your team" goes to the team console's sign-up (prod: "Get early access" by email until teams launch) |

This site is the **canonical home for PitchIQ legal documents**. The company site
(`predictivesports-web`) previously served copies at `/pitchiq/privacy|terms|kids-privacy`;
those routes now redirect here and should not be revived.

`/privacy` and `/terms` are rendered from `src/content/*.md`, which are **copies of
the documents the iOS app bundles** in
`PitchIQ/Packages/AuthService/Sources/AuthServiceUI/Resources/`. Users attest to a
specific version at sign-up, so the two copies must not drift:

1. Edit the document in the iOS repo (source of truth).
2. Copy it here, keeping the sync banner at the top of the file.
3. Bump `LegalDocument.termsOfServiceVersion` / `.privacyPolicyVersion` in
   `AuthService/SignupCompliance.swift` and the matching entry in `src/lib/legal.ts`.

Markdown is rendered by `src/lib/markdown.ts`, a small in-repo renderer covering the
subset those documents use. It mirrors `MarkdownBlock.parse` in the app's
`LegalDocumentView.swift` so both surfaces render the text the same way.

## Development

```bash
npm install
npm run dev
```

The coach buttons point at the team console of the same environment (see
`src/lib/links.ts`). `npm run dev:alpha` and `npm run build:alpha` build the alpha site:
an "Alpha" banner, `noindex` and a `robots.txt` that blocks crawlers, and buttons that
go to `https://teams.alpha.predictivesports.io`. `NEXT_PUBLIC_TEAMS_CONSOLE_URL`
overrides the console, for one running locally.

Prod doesn't link to a console until teams launch there. Until then `TEAMS_LIVE`
(`src/lib/links.ts`) is off, and the coach buttons read "Get early access" and open
an email to hello@predictivesports.io (with the visit's `?ref=` in the body). Set
`NEXT_PUBLIC_TEAMS_LIVE=true` in `.github/workflows/deploy.yml` once the prod
console, `TEAMS_ENABLED` on the prod API, live Stripe and the AASA file are all in
place. Alpha is always live.

## Deployment

Two sites from one repo:

| Site | Branch | Host | Build |
|---|---|---|---|
| `pitchiq.predictivesports.io` (prod) | `main` | GitHub Pages | `npm run build` |
| `pitchiq.alpha.predictivesports.io` | `alpha` | Cloudflare Pages, project `pitchiq-web-alpha` | `npm run build` with `NEXT_PUBLIC_SITE_ENV=alpha` and `NODE_VERSION=22` |

Push to `alpha` to try a change on the alpha site; merge to `main` to publish it.
Cloudflare also builds a preview for every other branch at `<branch>.pitchiq-web-alpha.pages.dev`.
The alpha domain is a Namecheap CNAME `pitchiq.alpha → pitchiq-web-alpha.pages.dev.`

### Prod (GitHub Pages)

Static export (`output: "export"`), deployed to GitHub Pages on push to `main` via
`.github/workflows/deploy.yml`. `trailingSlash: true` makes the export emit
`privacy/index.html` rather than `privacy.html`, which is what GitHub Pages resolves
unambiguously.

The custom domain comes from `public/CNAME`. It requires a DNS record at the
`predictivesports.io` zone:

```
pitchiq   CNAME   predictivesports.github.io.
```

Without it the domain does not resolve, even though the Pages build succeeds.
After DNS propagates, enable **Enforce HTTPS** in the repo's Pages settings.
