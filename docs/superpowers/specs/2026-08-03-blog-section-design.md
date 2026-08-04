# Blog Section + RNDV Launch Post — Design

**Date:** 2026-08-03
**Status:** Approved (brainstorming complete)
**Scope:** Add a real blog system to delage.io and ship its first post: a long-form product story + technical deep-dive on RNDV.

## Goals

- A `/blog` section built for more than one post: index page + per-post pages, trivial to add post #2.
- First post: ~3,000–3,500 words on RNDV combining product story, technical deep-dive, and "what shipped" portfolio framing.
- Visuals and typography stay fully on the site's retro design system (VT323 / Press Start 2P / Space Mono, cream/plum palette, 2px borders, offset shadows).

## Decisions from brainstorming

| Question | Decision |
|---|---|
| Blog scope | Real blog system (index + `[slug]` routes, MDX authoring) |
| Authoring format | MDX via `@next/mdx` + `gray-matter` (Approach A; rejected TS-data posts and plain-markdown pipeline) |
| Role framing | Product-led, role implicit. First person, no titles; "cofounder" only if a bio line requires one. Never "CTO". |
| Disclosure | In-bounds: stack names, deep architecture detail, link to clubrndv.com, App Store screenshots, "under App Store review at time of writing". Out-of-bounds: pricing/business figures, keys/URLs/credentials, security-audit findings, teammate attribution. |
| Length | Long-form deep dive (~3,000–3,500 words) |
| Deliberately skipped (YAGNI) | RSS, tags/categories, syntax-highlighting library, reading-time |

## Architecture

All paths relative to the repo root; the Next app lives in `src/`.

```
src/content/blog/rndv.mdx          — the post (frontmatter + prose)
src/src/app/blog/page.tsx          — blog index (lists posts, newest first)
src/src/app/blog/[slug]/page.tsx   — post page (generateStaticParams from content dir)
src/src/lib/blog.ts                — content lib: read content/blog, parse frontmatter,
                                     getAllPosts() / getPost(slug)
src/mdx-components.tsx             — MDX → themed typography mapping
src/src/components/blog/           — PostLayout, PostCard, Figure (lightbox), Callout
src/public/blog/rndv/              — post images (App Store screenshots etc.)
```

- **Frontmatter shape:** `title`, `date`, `summary`, `hero` (image path), `published` (boolean — unpublished drafts excluded from index and static params).
- **Static generation only.** No runtime filesystem reads; compatible with `output: "standalone"`.
- **Index page** follows the `/coursework` visual pattern: `SectionLabel` / `SectionHeading` from `RetroEffects`, back-link to home, `PostCard` list (pixel-font title, retro-font date + summary, hero thumbnail, 2px border + offset shadow).
- **Post page:** `PostLayout` with ~65ch prose column, hero image, title/date header. Typography via `mdx-components.tsx`: headings in Press Start 2P at small sizes, body in Space Mono, links in periwinkle, `pre`/`code` as bordered cream cards (no highlighting dependency), themed blockquotes. `Figure` reuses the coursework `Lightbox` for click-to-zoom. Tall iPhone screenshots render as float/grid pairs, not full-width.
- **Nav:** add `Blog` (`/blog`) to `navLinks` in `siteData.ts`. Navbar already branches on route-vs-anchor links; no Navbar changes.
- **Error handling:** unknown slug → `notFound()`. Malformed frontmatter/MDX fails `npm run build`.
- **Verification:** `npm run build` + visual check of `/blog` and `/blog/rndv` in dev.

## Post outline — "Building RNDV: a live social layer on real-world places" (slug `rndv`)

1. **The product** (~500w) — "On the Air" at a venue; friends see it on a live map, join in one tap. Core reframe: a rendezvous is a shared object with members and no owner; it lives while anyone is still airing.
2. **Design decisions that became engineering** (~500w) — location sharing is never automatic (safety stance); visibility is union-of-friends (a database-policy problem); membership is derived from shared `rndv_id`, not stored in a join table.
3. **The stack, briefly** (~250w) — SwiftUI + iOS 18 `@Observable`, Supabase (Postgres + RLS + Realtime + pg_cron + edge functions), MapLibre with custom map styles, ActivityKit, APNs, StoreKit 2. Why Postgres-with-RLS-as-security-boundary is an architecture, not a shortcut.
4. **Four deep dives** (~1,500w total):
   - Visibility as row-level security — union-of-friends in RLS; client never filters for privacy; the InitPlan per-row-evaluation performance lesson.
   - Geofencing and the exit-grace window — category-based radii (café 100m … stadium 750m), 5-minute grace with "Still here?" notification, app-kill recovery, refusal to auto-end/auto-air.
   - Making the map survive hundreds of live presences — annotation identity diffing, realtime deltas patched in place, viewport-bounded RPCs, stale-while-revalidate cold-start snapshot.
   - One push pipeline, one definition of "unread" — server-side fan-out; `unread_badge_total` RPC read by both APNs badge and in-app badge; mute = silence, not hide.
5. **What shipped** (~350w) — production-system scope (moderation proxy, account deletion, migration discipline, CI, subscription infra) carried to App Store submission. Close: under App Store review at time of writing + clubrndv.com link.

**Images:** hero + 3–4 store screenshots from the RNDV repo (`screenshots/store-*`), copied into `src/public/blog/rndv/`, placed at relevant sections.

## Content-safety checklist for the post

Before publishing, verify the post contains none of: Supabase project URL or keys, edge-function names tied to security behavior, App Review credentials, pricing figures, security-audit/vulnerability details, real-name attribution of collaborators.
