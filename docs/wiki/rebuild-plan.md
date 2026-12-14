---
type: Plan
title: Rebuild Plan — Modern Reinterpretation of alessandrotorri.it
description: Stop/restart plan for rebuilding the live Adobe Portfolio site as a modern reinterpretation in this repo.
tags: [plan, rebuild, gallery, phases, resume]
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-10-29T00:00:00Z }
status: stable
sources:
  - id: live-site
    resource: https://alessandrotorri.it/
    title: Live Adobe Portfolio site
  - id: raw-rebuild
    resource: docs/raw/2026-10-29-rebuild.md
    title: Personal Website Rebuild (raw, immutable)
  - id: roadmap
    resource: concepts/roadmap.md
    title: Original project roadmap (deprecated)
  - id: decision-0003
    resource: decisions/0003-exact-look-and-feel.md
    title: Exact look & feel, modern implementation
  - id: decision-0018
    resource: decisions/0018-image-catalog-and-layout.md
    title: Master image catalog, GitHub discovery and per-gallery layout controls
---

# Rebuild Plan — Modern Reinterpretation of alessandrotorri.it

> **Single source of truth to stop / restart work at any point.**
> Update `## Status` after every work session. See `## Resume Protocol` at the bottom.
> "Exact look & feel" is locked by [Decision 0003](decisions/0003-exact-look-and-feel.md); "modern" refers to the implementation, not a redesign.

## 0. Goal & Locked Decisions

Recreate https://alessandrotorri.it/ (owner's live Adobe Portfolio site) with the **exact look & feel** inside **this repo** (`/Users/abstract/CODE/personal/alessandrotorri.it`, React 19 + Vite + MUI 7 + Zustand + Firebase), plus a protected administrator section.

Decisions locked 2026-09-08, amended 2026-10-29:

1. **Scope:** current repository, visual parity with the live site, modern implementation. Not a fresh repo; not a redesign. See [Decision 0003](decisions/0003-exact-look-and-feel.md).
2. **Images:** static repository assets under `public/galleries/`; Firestore `images` stores metadata and `galleries` stores membership, cover and layout. The Adobe CDN dataset stays as the public fallback until the owner seeds galleries ([Decision 0016](decisions/0016-gallery-management.md), [Decision 0018](decisions/0018-image-catalog-and-layout.md)).
3. **Admin:** the gallery admin is built and exercised live; the release workflow deploys the rules. Content seeding continues ([Decision 0003](decisions/0003-exact-look-and-feel.md), [Decision 0025](decisions/0025-release-v1-and-ci-cd.md)).
4. **Stack:** no new deps without approval. MUI only, `sx` prop, Zustand, React Router. See [Tech Stack](concepts/tech-stack.md) and [Agent Rules](rules/agent-rules.md).
5. **Process:** every change runs [The Usual Loop](rules/workflow.md) and updates this wiki in the same PR.

Original reference (read 2026-09-08 via WebFetch):

- Header fixed: left `GALLERIE`, center `ALESSANDRO TORRI`, right Instagram + YouTube.
- Home = `/gallery`: 2-col grid, 16:9 covers, centered uppercase titles: FAVORITE, ULTIMI LAVORI, FRANCIA, IRLANDA, ITALIA, PORTOGALLO, REGNO UNITO, SCOZIA, SPAGNA.
- Detail e.g. `/01-favorite`: centered H1 + single-column feed, full-width image + small caption (`Eilean Donan Castle - Scozia`, etc.). Lightbox dark `#111 @0.9`, download disabled, lazy + `srcset 640w-5120w`.
- Footer: `↑ Back to Top` + `Copyright © Alessandro Torri 2026`.
- Theme `marta/ludwig`, white bg, black text, Adobe Fonts sans, page/link transitions.

## 1. Target Information Architecture

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `HomePage` (rewritten as cover grid) | Entry — same content as `/gallery`, like original where `/` → gallery |
| `/gallery` | `GalleryPage` | 9 collection covers, 2-col responsive |
| `/gallery/:collectionName` | `CollectionPage` | Single-column feed + captions + lightbox |
| `/login`, `/admin`, `/admin/gallery/:galleryId` | existing | Admin gallery management ([Decision 0016](decisions/0016-gallery-management.md)) |
| `/projects`, `/about` | — | **Do not create yet.** Remove links from Navbar (currently dead links in `src/layout/Navbar.layout.tsx:84-89`) |

Layout shell (`src/layout/Shared.layout.tsx`): `Navbar` + `<Outlet/>` + `Footer` + `BacktoTopButton`. Keep.

## 2. Temporary Content Model (CDN phase)

New file `src/data/collections.data.ts`:

```ts
export interface CollectionCover { slug: string; title: string; cover: string; coverSrcSet?: string }
export interface CollectionPhoto { src: string; caption: string }
```

- 9 covers from live site (16:9 `carw_16x9x1280.jpg` variants for grid, `32px` blur placeholder where available).
- Per-collection photo lists: start with `favorite` (24 captions scraped 2026-09-08), others progressively scraped from `/02-ultimi-lavori`, `/07-francia`, etc.
- Since 2026-11-16 this dataset is the **fallback**: Firestore `galleries` overrides it when present ([Decision 0016](decisions/0016-gallery-management.md)).

Caption seed (favorite, already captured): Eilean Donan Castle - Scozia, Badlands - South Dakota, Falaise d'Étretat - Normandia (x2), Dolomiti di Brenta, Lago di Braies, Tellaro, Grandes Jorasses, Riomaggiore, Bedruthan steps / Holywell Bay / Land's End - Cornovaglia, Vernazza, Pointe du Raz / Pointe du Van / Kermorvan - Bretagna, Arnìa - Cantabria, Virxe da Barca - Galizia, Cabo de São Vicente / Cabo da Roca - Portogallo, Dunquin pier / The three sisters - Irlanda, Faro di Goury / Le Mont Saint-Michel - Francia.

## 3. Design Tokens (modern reinterpretation)

Keep `src/style/theme.ts` (Inter + Playfair Display, `borderRadius: 0`). Changes:

- Light: bg `#ffffff`, paper `#fafafa`, text `#1a1a1a`. Dark: bg `#0a0a0a`, paper `#121212`.
- Navbar: glass `blur(20px) saturate(180%)`, `alpha(bg,0.7)`, uppercase `0.75rem / 0.2em` links, opacity-hover (no ripple). Center logo `ALESSANDRO TORRI`.
- Covers: 4:3, `overflow:hidden`, hover `brightness(0.86)`, title uppercase centered and shown only on hover/focus over a stronger gradient ([decision 0012](decisions/0012-gallery-hover-titles-and-copy-guard.md)).
- Detail feed: max-width `~900px` centered single column, `spacing 4-6`, caption `body2 secondary centered`.
- Lightbox: fullscreen `Dialog`, `rgba(0,0,0,0.85)` + `backdrop blur(15px)`, arrows sides (desktop) / bottom (mobile), Esc/arrows keyboard, caption only (EXIF placeholder removed 2026-11-07).
- Footer: transparent, top divider, `© {year} Alessandro Torri` + Instagram + YouTube icons, centered Back-to-Top.

## 4. Phases, Tasks & Acceptance

### Status

| Phase | Name | Status | Notes |
|-------|------|--------|-------|
| F | Knowledge foundation | done | OKF bundle (v0.2 on 2026-10-29, upgraded to v0.3 on 2026-12-11), docs audit, `AGENTS.md`, usual-loop skill, green baseline; links stopped leaving the bundle 2026-12-14 ([decision 0030](decisions/0030-wiki-self-contained-links.md)) |
| D | Dependency refresh | done (in-range + MUI 9 + grpc override) | 19 packages updated; MUI 9.5 adopted (decision 0006); Vite 8, ESLint 10, uuid 14, globals 17 adopted (decision 0015); TypeScript 7 blocked, Firebase 13 deferred (issue #6); grpc advisory cleared by override (decision 0013) |
| L | Layout refinements | done | owner feedback 2026-10-29; fonts, hover, covers, footer, mobile drawer (decision 0008) |
| L2 | Gallery layout refinements | done | owner feedback 2026-11-07; hover-only centered cover titles, 4:3 covers, tighter grid, pointer cursors, EXIF label removed, copy guard (decision 0012) |
| 0 | Baseline & cleanup prep | done | originally lint 3 errors + 1 warning and red build; fixed 2026-10-29 (commit `31d6854`) |
| 1 | Data layer (CDN) | done | `src/data/collections.data.ts`: 9 CDN covers + 24 favorite captions; per-photo URLs still TODO |
| 2 | Navbar + Footer + Shell | done | triptych nav (Gallerie/logo/IG+YT+theme), mobile drawer, centered footer; zero lint issues |
| 3 | Gallery grid (`/` + `/gallery`) | done | 9 covers, 2-col `sm+`, `CollectionCover` + `CollectionGrid`, Home renders the grid (decision 0007) |
| 4 | Collection feed + lightbox | done | static 89-photo dataset, Masonry feed, hover captions, `PhotoLightbox`, keyboard nav |
| 5 | Polish (SEO, responsive, perf) | done | meta/OG hook, robots/sitemap, lazy routes, chunks, error boundary; deployed Lighthouse moved to issue #22 (closed #14, 2026-11-07) |
| 6 | Admin reconnect | done (2026-11-19) | gallery admin, Firestore `galleries`, static images and public read with fallback; the owner has exercised indexing, assignment, detach, visibility and cover/ratio writes live ([decision 0016](decisions/0016-gallery-management.md)); rules deployment is automated in the release workflow. Content seeding continues |
| 7 | Image catalog & layout | done (2026-11-17) | master `images` catalog, GitHub discovery, `/admin/images` filters, cover designation, featured galleries, `layoutConfig` ([decision 0018](decisions/0018-image-catalog-and-layout.md)); admin preview fallback added 2026-11-18 ([decision 0019](decisions/0019-admin-image-preview-fallback.md)); live project not exercised |
| 8 | Release v1.0.0 | done (2026-11-19); deployed 2026-11-21 | version `1.0.0`, CI lint/typecheck/build, preview and production deploy workflows, Firebase Hosting config, release report and deployment playbook ([decision 0025](decisions/0025-release-v1-and-ci-cd.md)). Two credential blocks were fixed: the workflow now accepts either Firebase secret ([decision 0026](decisions/0026-firebase-credentials-and-workflow-consolidation.md)) and the CI service account was granted `roles/firebaserules.admin`. `Deploy` succeeded; `https://alessandrotorri-it.web.app` serves the app. Custom domain, admin smoke test and the GitHub Release remain |

Update this table on every stop. Statuses: `pending | in-progress | done | deferred`.

### Phase 0 — Baseline (30 min) — done

- [x] `npm run lint`, `npm run build` — originally red; fixed 2026-10-29.
- [x] Read `src/App.tsx`, `src/layout/*`, `src/pages/HomePage.tsx`, `src/pages/GalleryPage.tsx`, `src/pages/CollectionPage.tsx`, `src/components/PhotoGallery.component.tsx`, `src/components/ProgressiveImage.component.tsx`.
- [x] Baseline recorded in the audit (`docs/raw/reviews/2026-10-29-docs-audit.md`).

### Phase 1 — Data layer — done

Files: `src/data/collections.data.ts` (+ `src/data/collections.photos.ts` if large).

- [x] Export `COLLECTIONS: CollectionCover[]` (9 entries, slug = `01-favorite`, `02-ultimi-lavori`, `07-francia`, `09-irlanda`, `03-italia`, `05-portogallo`, `08-uk`, `06-scozia`, `04-spagna`; title uppercase IT).
- [x] Export `PHOTOS: Record<string, CollectionPhoto[]>` — favorite fully filled (24 rows, CDN URLs + captions above); others stub with cover repeated + `TODO scrape`.
- [x] `npm run lint && npm run build` passes.
- Acceptance: `import { COLLECTIONS }` works from a test page; no Unsplash URLs remain in data.

### Phase 2 — Navbar + Footer + Shell — done

Files: `src/layout/Navbar.layout.tsx`, `src/layout/Footer.layout.tsx`, `src/layout/NavbarWrapper.layout.tsx`, `src/App.tsx` (routes only if needed).

- [x] Navbar: left single link `GALLERIE → /gallery`; center `ALESSANDRO TORRI → /`; right Instagram (`http://instagram.com/alessandrotorriph`) + YouTube (`https://www.youtube.com/c/AlessandroTorri`) + theme toggle. Remove `/projects`, `/about`. Mobile: hamburger → same 3 items.
- [x] Footer: `↑ Back to Top` anchor + `Copyright © Alessandro Torri {year}` centered + both socials.
- [x] Keep `SharedLayout` outlet order. Keep dark/light toggle via `themeStore`.
- Acceptance: desktop + 390px mobile header matches original triptych; no dead routes in nav.

### Phase 3 — Gallery grid — done

Files: `src/pages/GalleryPage.tsx`, `src/pages/HomePage.tsx`, `src/components/CollectionCover.component.tsx` (new), `src/components/CollectionGrid.component.tsx` (new).

- [x] `GalleryPage`: `Container maxWidth lg`, no `H2 Explore the Collections`; grid `xs:1 sm:2` (`Masonry` NOT needed here — plain `Grid`), `16:9` covers from `COLLECTIONS`, title inside the cover over a bottom gradient, `Link → /gallery/:slug`, no entrance animation (refined by decision 0008).
- [x] `HomePage`: renders the same `<CollectionGrid />` (decision 0007). Removed the Unsplash hero, commented Firestore blocks, and the `height:3000px` hack.
- [x] Deleted dead `src/components/Navbar.tsx`.
- [x] Acceptance: `/` and `/gallery` show 9 covers, 2-col from `sm`, 1-col mobile, click navigates.
- Verification: `npm run lint` and `npm run build` pass on 2026-10-29.

### Phase 4 — Collection feed + lightbox — done

Files: `src/pages/CollectionPage.tsx` (rewritten), `src/components/PhotoLightbox.component.tsx` (new), `src/components/ProgressiveImage.component.tsx`, `src/data/collections.photos.ts` (new).

- [x] Read slug via `useParams`, look up `COLLECTIONS` and `PHOTOS[slug]`; H1 = title uppercase centered; desktop breadcrumb in the navbar, hidden on mobile ([decision 0010](decisions/0010-navbar-breadcrumb.md)).
- [x] Masonry feed (`xs: 1`, `sm: 2`, `md: 3`, `maxWidth="lg"`) with each image at its intrinsic ratio (refined by [decision 0009](decisions/0009-masonry-feed-hover-captions.md)).
- [x] Caption hidden by default; on hover/focus a ~50% black gradient fades in and the caption slides up to the center.
- [x] Lightbox: fullscreen Dialog dark + blur, img `contain` max 75vh, caption + EXIF placeholder, prev/next + Esc/arrows, mobile arrows below.
- [x] No Firestore query in `CollectionPage`; static data only.
- [x] All 9 collections captured from the live site: 89 photos total, favorite 24, with real CDN URLs, captions and ratios.
- Acceptance: `/gallery/01-favorite` shows 24 images with correct captions; lightbox keyboard works; MUI Dialog locks body scroll.

### Phase 5 — Polish — done

- [x] Per-page `<title>` + meta description + canonical/OG/Twitter via `usePageMeta`; `index.html` defaults no longer use `%VITE_APP_SITE_TITLE%`.
- [x] `robots.txt`, `sitemap.xml` in `public/`.
- [x] Responsive audit 390/768/1280; lightbox keyboard + scroll lock verified.
- [x] `React.lazy` for Gallery/Collection/Login/Admin; `Suspense` + `ErrorBoundary` around `<Outlet/>`.
- [x] Images use `loading="lazy"` except the first feed image, which is eager/high-priority; Masonry preserves aspect ratio and avoids CLS.
- [x] Manual chunks for React, MUI and Firebase; `firebase.ts` split from `firebaseData.ts`; no chunk over 500 kB.
- [x] Removed the dead `PhotoGallery` demo and unused `framer-motion`.
- [x] Empty/unknown collection state (`Collezione non trovata`, `Nessuna foto disponibile`).
- Acceptance: lint/build green, a11y/best-practices/SEO 100. Local Lighthouse performance was 74 because of a 6.7s local-preview TTFB; deployed verification is issue #22.

### Phase 6 — Admin reconnect — done 2026-11-19

Done 2026-11-16: `ProtectedRoute` on the admin routes; Firestore `galleries` with embedded images; full gallery CRUD, ordering, image assignment with previews, alt text and ratios; Zustand `useGalleryStore`; public pages read Firestore with the static dataset as fallback; admin-only rules ([decision 0016](decisions/0016-gallery-management.md), [decision 0014](decisions/0014-admin-route-protection.md)). The embedded-image model was superseded by the master catalog on 2026-11-17 ([decision 0018](decisions/0018-image-catalog-and-layout.md)).

- [x] Client-side Firestore diagnostics and the `admins/{uid}` preflight banner ([decision 0017](decisions/0017-firestore-permission-diagnostics.md), [playbook](rules/firestore-permissions.md)).
- [x] Admin writes exercised live: indexing, assignment, detach, visibility, cover, ratio and layout saves succeed against the deployed project.
- [x] `firestore.rules` deployment automated in `deploy.yml` (rules first, then hosting).
- [ ] Commit photos to `public/galleries/`, index them from `/admin/images`, assign galleries and designate covers.
- [x] Retire the Adobe CDN fallback: Firestore is authoritative whenever it returns galleries; the dataset remains only for read failure or an empty collection.
- [ ] Remove the retired 2026-03 `images` documents from the console (optional; the client ignores them).
- [ ] Optional: responsive variants for repository images; revisit with [Photo Storage and Backend Options](concepts/photo-storage-options.md).

### Phase 7 — Image catalog & layout — done 2026-11-17

Source: `docs/raw/2026-11-17-admin-galleries-v2.md`, [decision 0018](decisions/0018-image-catalog-and-layout.md).

- [x] `images` catalog with `filename`, `path`, `title`, `description`, `alt`, `aspectRatio`, `galleryIds`; ids derived from the filename.
- [x] Galleries reference ordered `imageIds`; `galleryIds` and `imageIds` change together in one batch.
- [x] GitHub discovery of `public/galleries/` (`VITE_GITHUB_REPO`, `VITE_GITHUB_BRANCH`), rate-limit handling and retry.
- [x] `/admin/images` with the five filters, inline metadata edits, assignment, "+ Nuova galleria" and bulk indexing.
- [x] Cover designation with `coverImageId` + denormalized `coverImageUrl`; automatic promotion on removal.
- [x] `isFeatured` / `featuredOrder`, featured covers pinned at the top; one featured renders as a compact banner, two or more as a half-width pair ([decision 0024](decisions/0024-featured-layout-logotype-admin-cleanup.md)).
- [x] `layoutConfig` (aspect ratio, padding) applied to the cover and feed; `object-fit: cover; object-position: center`.
- [x] Rules for `images` and the extended gallery validation; validated indirectly by successful live admin writes and deployed by the release workflow.
- [x] Admin previews fall back to the GitHub raw URL when a discovered file is not in the checkout (2026-11-18, [decision 0019](decisions/0019-admin-image-preview-fallback.md)).
- [x] Assigned images can be detached from `/admin/images` with an atomic write and cover promotion (2026-11-18, [decision 0020](decisions/0020-gallery-detach-and-public-cache.md)).
- [x] Public galleries are cached between navigations; pages show a loader instead of the static placeholders before the first read (2026-11-18, [decision 0020](decisions/0020-gallery-detach-and-public-cache.md)).
- [x] Galleries and catalog images have an `isVisible` flag; hidden galleries and galleries with no visible photos are filtered out of the public site (2026-11-18, [decision 0021](decisions/0021-visibility-and-empty-galleries.md)).
- [x] Aspect-ratio precedence documented and made visible in the admin previews; `Naturale` covers use the image ratio. Lightbox caption reduced to `body2` (2026-11-18, [decision 0021](decisions/0021-visibility-and-empty-galleries.md)).
- [x] Gallery cover chosen from the gallery's own photos via a select; `coverSpacing` separates gallery spacing from photo spacing; an explicit photo ratio wins in the feed (2026-11-18, [decision 0022](decisions/0022-cover-spacing-and-photo-ratios.md)).
- [x] Featured galleries separated from the rest by a centered solid `LUOGHI` divider in the shared grid (2026-11-18, [decision 0023](decisions/0023-featured-gallery-divider.md)).
- [x] Featured sizing by count (single banner / pair), footer social links removed, serif uppercase logotype, and a single gallery edit path (2026-11-19, [decision 0024](decisions/0024-featured-layout-logotype-admin-cleanup.md)).
- [x] Admin flows exercised live: indexing, assignment, detach, visibility, cover, ratio and layout saves.

### Phase 8 — Release v1.0.0 — done 2026-11-19

Source: `docs/raw/2026-11-19-v1.0.md`, [decision 0025](decisions/0025-release-v1-and-ci-cd.md), release report (`docs/raw/reviews/2026-11-19-v1.0.0-release.md`).

- [x] `package.json` and lockfile at `1.0.0`; `npm run typecheck`.
- [x] `ci.yml` runs lint, typecheck and build on `development`/`main` and PRs.
- [x] `preview.yml` deploys Firebase Hosting preview channels for PRs (skips without the secret).
- [x] `deploy.yml` deploys `firestore.rules` then Hosting `live` on `main`/`v*` tags.
- [x] `firebase.json` hosting (`dist`, SPA rewrite) and `.firebaserc` (`alessandrotorri-it`).
- [x] [Deployment playbook](rules/release-deployment.md) and release report (`docs/raw/reviews/2026-11-19-v1.0.0-release.md`).
- [ ] Add `FIREBASE_SERVICE_ACCOUNT`, create `main`, tag `v1.0.0` and run the first deploy (post-merge checklist).

## 5. Verify Commands (run before every stop)

```bash
npm run lint
npm run typecheck
npm run build
# manual: npm run dev → check /, /gallery, /gallery/01-favorite on desktop + mobile width
```

CI runs lint, typecheck and build on every push and PR (`.github/workflows/ci.yml`); `deploy.yml` runs the same before deploying.

`scripts/check-docs.mjs` validates that every local link resolves **and** that no link in `docs/wiki/` resolves above the bundle root; an escaping link fails the run with `link escapes the bundle`. The rule in [decision 0030](decisions/0030-wiki-self-contained-links.md) is therefore enforced by lint, not by review.

## 6. Resume Protocol

1. Read `AGENTS.md`, this file's `Status` table, and the last entry in [the log](log.md).
2. Read `src/data/collections.data.ts` to see content progress.
3. Run verify commands, pick the first `in-progress`/`pending` phase.
4. After each session: flip statuses, append to [the log](log.md) (newest first, ISO date), update the wiki per [The Usual Loop](rules/workflow.md), commit per [Git Conventions](rules/git-conventions.md), and open a draft PR.

## 7. Relevant Files Index

| File | Role in rebuild |
|------|-----------------|
| `AGENTS.md` | Canonical agent schema and read order |
| `.github/workflows/ci.yml` | Lint, typecheck and build on pushes and PRs |
| `.github/workflows/preview.yml` | PR preview channels on Firebase Hosting |
| `.github/workflows/deploy.yml` | Firestore rules + Hosting `live` on `main` / tags |
| `firebase.json`, `.firebaserc` | Hosting `dist` with SPA rewrite; default project |
| `package.json` | Scripts (`typecheck`) and version `1.0.0` |
| `docs/wiki/rules/release-deployment.md` | Release, secrets, rollback playbook |
| `docs/raw/reviews/2026-11-19-v1.0.0-release.md` | v1.0.0 scope, verification and post-merge checklist |
| `.agents/skills/usual-loop/SKILL.md` | Loadable version of the loop |
| `docs/raw/` | Immutable sources |
| `docs/wiki/sources/`, `docs/wiki/decisions/`, `docs/raw/reviews/` | Source summaries, decisions, audits |
| `src/data/collections.data.ts` | CDN covers + captions (public fallback) |
| `src/data/collections.photos.ts` | 89 static photos with captions and ratios (public fallback) |
| `src/data/galleries.mapper.ts` | Joins galleries with the catalog; cover/photo mapping, ratio and featured sort |
| `src/services/galleries.service.ts` | Firestore gateway for galleries, membership diffs and assignment |
| `src/services/images.service.ts` | Firestore gateway for the image catalog |
| `src/services/githubImages.service.ts` | Read-only GitHub discovery of `public/galleries/` |
| `src/store/galleryStore.ts` | Zustand gallery store (admin) |
| `src/store/imageStore.ts` | Zustand image catalog store (admin) |
| `src/hooks/usePublicGalleries.ts` | Cached public read + catalog join with fallback |
| `src/services/publicGalleries.service.ts` | Public gallery cache, deduplicated load and invalidation |
| `src/types/gallery.types.ts` | Gallery, layout and resolved-image types |
| `src/types/image.types.ts` | Catalog image, repository file and filter types |
| `src/pages/AdminDashboard.tsx` | Gallery list, create/edit/delete, ordering |
| `src/pages/AdminImagesPage.tsx` | Catalog, GitHub scan, filters, assignment, quick gallery |
| `src/pages/AdminGalleryDetailPage.tsx` | Gallery editor shell |
| `src/components/AdminNav.component.tsx` | Admin section navigation |
| `src/components/ImageCatalogCard.component.tsx` | Catalog entry: preview, metadata, assignment |
| `src/components/RepositoryImage.component.tsx` | Admin preview with a GitHub raw fallback |
| `src/components/GalleryEditor.component.tsx` | Draft editing, validation and save |
| `src/components/GalleryFields.component.tsx` | Gallery fields, visibility, cover select, photo/gallery spacing, cover preview |
| `src/components/GalleryImageList.component.tsx` | Catalog assignment, cover star and ordering |
| `src/components/GalleryList.component.tsx` | Sortable gallery list |
| `src/pages/HomePage.tsx` | renders the cover grid |
| `src/pages/GalleryPage.tsx` | renders the cover grid |
| `src/pages/CollectionPage.tsx` | Masonry feed + lightbox |
| `src/components/CollectionCover.component.tsx` | cover card |
| `src/components/CollectionGrid.component.tsx` | shared 9-cover grid for `/` and `/gallery`, applies `coverSpacing` |
| `src/components/PhotoLightbox.component.tsx` | fullscreen photo lightbox |
| `src/components/ProgressiveImage.component.tsx` | progressive image loader |
| `src/components/ErrorBoundary.component.tsx` | route error fallback |
| `src/components/PageLoader.component.tsx` | Suspense fallback |
| `src/hooks/usePageMeta.ts` | per-route title/canonical/OG/Twitter |
| `src/App.tsx` | lazy routes; admin routes under `ProtectedRoute` |
| `src/components/ProtectedRoute.tsx` | admin guard (waits for `isAuthReady`) |
| `firestore.rules`, `firebase.json` | admin-only writes via `admins/{uid}`; public read of `galleries` and `images` |
| `public/galleries/` | static image assets referenced by Firestore galleries |
| `src/firebase.ts` | Firebase auth only |
| `src/firebaseData.ts` | lazy Firestore/Storage |
| `src/layout/Navbar.layout.tsx` | triptych nav + breadcrumb |
| `src/layout/Footer.layout.tsx` | compact footer |
| `src/style/theme.ts` | tokens, no new CSS system |
| `index.html` | fonts + default metadata |
| `public/robots.txt`, `public/sitemap.xml` | crawl/index files |
| `vite.config.ts` | manual chunks |
| `docs/wiki/concepts/seo-metadata.md` | SEO reference |
| `docs/wiki/concepts/gallery-system.md` | gallery pattern reference |
| `docs/wiki/concepts/design-system.md` | visual reference |

## 8. Out of Scope / Non-goals

- No About/Projects pages, no Tailwind/CSS Modules, no new deps without approval, no WebP pipeline yet.
- No Firebase Storage uploads: image bytes are repository assets ([Decision 0016](decisions/0016-gallery-management.md)).
- New admin routes must sit under `ProtectedRoute`; never expose admin data publicly.
- No redesign disguised as "modern reinterpretation" — [Decision 0003](decisions/0003-exact-look-and-feel.md) locks visual parity.
