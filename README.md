# martinestrin.com

Personal site — Next.js 16 (App Router, RSC), TypeScript, Tailwind v4, Motion.

```bash
npm install
npm run dev
```

## Editing content

**No copy lives in components.** Everything comes from three typed files:

| File | What's in it |
| --- | --- |
| `src/content/profile.ts` | Name, hero lines, intro, bio, links, stack, availability |
| `src/content/experience.ts` | Roles, dates, bullets |
| `src/content/projects.ts` | Projects and their full case-study bodies |

Grep for `TODO(martin)` to find every placeholder still standing in for real
content. The most important one is the current role in `experience.ts`.

Changing `profile.ts` also updates `<title>`, Open Graph tags, JSON-LD
structured data, the sitemap, and the ⌘K palette — there is nothing to keep in
sync by hand.

### Adding a project

Append to `projects` in `src/content/projects.ts`. The `slug` becomes the URL,
and the optional `study` block turns `/work/<slug>` into a full case study.
Static params, the sitemap, the palette, and next/previous links all derive
from the array — nothing else to register.

A project without `study` still gets a page; it just shows the links and a
short "write-up in progress" note.

## Deploying

The site is a full static export (`output: "export"` in `next.config.ts`) —
`next build` writes plain HTML/CSS/JS to `out/`, with no Node server behind
it. That means any static host works, not just ones that speak Next.js.

**Netlify Drop** (fastest — no account, no git, no build step on their side):

```bash
npm run build
```

Then drag the `out/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
It deploys immediately and gives you a live URL. Re-running `npm run build`
and dragging `out/` again redeploys — there's no persistent connection to
keep in sync.

**Vercel / a git-based host:** push to GitHub and import the repo. Vercel
detects the static export automatically; no config needed there either.

Either way, `SITE_URL` in `src/content/profile.ts` is the canonical origin
baked into OG tags and the sitemap — update it before deploying anywhere but
`martinestrin.com`, since a static export can't infer it from the request.

Two things to do once the site is live:

- Redirect `projects.martinestrin.com` → `martinestrin.com/work`, since the old
  projects subdomain is folded into this site.
- Drop the real résumé at `public/resume.pdf` (currently linked but missing).

### If the site ever needs a server again

`output: "export"` means no API routes, no middleware, and `next/image`
serves unoptimized `<img>` tags instead of resizing on request (see
`images.unoptimized` in `next.config.ts`) — none of that is used today, so
nothing was given up to enable this. If a future feature needs one of those
(the old GitHub-activity integration was the one thing that would have),
remove `output: "export"` and deploy to Vercel instead of a static host.

## Notes on the build

- **Everything is static.** Every route is prerendered at build time into
  `out/` — there's no server at runtime, by any host.
- **Motion is opt-out-safe.** `prefers-reduced-motion` collapses every reveal,
  parallax, magnetic hover, and the custom cursor to a static state. Reveals
  resolve to fully visible — never stuck at `opacity: 0`.
- **The custom cursor only mounts for fine pointers** and re-evaluates if the
  input device changes, so touch and keyboard users keep the native cursor.
- **`background-clip: text` does not paint through `overflow-hidden`.** The
  hero gradient is applied per-word inside the masks, not on the `<h1>` — see
  the comment in `src/components/sections/Hero.tsx` before refactoring it.
