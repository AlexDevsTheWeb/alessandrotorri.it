# Decisions

Architecture and process decisions for this project, newest first. Each decision records context, the choice, and consequences. Decisions are immutable records; supersede rather than rewrite.

* [0030 — Keep every wiki link inside the bundle](0030-wiki-self-contained-links.md) - No link in `docs/wiki/` climbs out with `..`; raw sources, reports and `AGENTS.md` are referenced as repo-relative code paths.
* [0029 — Use file-relative links in the wiki](0029-relative-wiki-links.md) - Root-absolute `/section/page.md` links break path-resolving linters; use file-relative targets and enforce them with `npm run lint:docs`.
* [0028 — Keep review reports under docs/raw/reviews](0028-reviews-in-raw-layer.md) - One canonical copy of each audit report in the raw layer; the wiki links to it instead of duplicating a reviews section.
* [0027 — Adopt OKF v0.3](0027-adopt-okf-v0-3.md) - Current bundle metadata, path resolution, status vocabulary and deprecation fields.
* [0026 — Accept either Firebase secret and keep three workflows](0026-firebase-credentials-and-workflow-consolidation.md) - Project-specific secret first with the generic one as fallback, credential validation before deploy, no generated workflows, `main` cleanup kept separate.
* [0025 — Release v1.0.0 and CI/CD strategy](0025-release-v1-and-ci-cd.md) - Version 1.0.0, preview/production workflows, rules deploy with hosting, main/tag after merge, raw layer untouched.
* [0024 — Compact featured layout, serif logotype and one gallery edit path](0024-featured-layout-logotype-admin-cleanup.md) - Single featured banner vs pair, footer socials removed, serif uppercase logotype, edit dialog removed.
* [0023 — Divider between featured and other galleries](0023-featured-gallery-divider.md) - Solid centered `LUOGHI` divider in the shared grid when both groups exist.
* [0022 — Cover picker, gallery spacing and photo ratios](0022-cover-spacing-and-photo-ratios.md) - Cover chosen from the gallery's photos, separate cover spacing, photo ratio wins in the feed.
* [0021 — Hide empty galleries and add visibility flags](0021-visibility-and-empty-galleries.md) - `isVisible` on galleries and images, public filtering of hidden/empty content, explicit ratio precedence, smaller lightbox caption.
* [0020 — Detach images directly and cache public gallery reads](0020-gallery-detach-and-public-cache.md) - Removable gallery chips with atomic detach and cover promotion; cached public reads with a loader.
* [0019 — Admin previews fall back to the GitHub raw URL](0019-admin-image-preview-fallback.md) - Repository previews retry through raw.githubusercontent.com when the file is not in the checkout; public rendering unchanged.
* [0018 — Master image catalog, GitHub discovery and per-gallery layout controls](0018-image-catalog-and-layout.md) - Images catalog with `galleryIds`, galleries reference `imageIds`; GitHub discovery, covers, featured galleries, layout config.
* [0017 — Diagnose Firestore permission failures in the client](0017-firestore-permission-diagnostics.md) - Structured logs, actionable errors, admins/{uid} preflight; no rule relaxation.
* [0016 — Manage galleries in Firestore with static repository images](0016-gallery-management.md) - Replaces Storage uploads; galleries collection, embedded images, public read with static fallback.
* [0015 — Adopt Vite 8, ESLint 10, uuid 14 and globals 17; defer TypeScript 7 and Firebase 13](0015-dependency-majors-batch.md) - Majors evaluated one at a time; TypeScript 7 blocked by typescript-eslint.
* [0014 — Protect admin routes and gate data with an admins allowlist](0014-admin-route-protection.md) - ProtectedRoute, isAuthReady, and rules with admins/{uid}.
* [0013 — Override @grpc/grpc-js to a patched 1.14 release](0013-grpc-js-override.md) - Scoped override clears the Firestore advisory; browser bundle unaffected.
* [0012 — Gallery covers reveal titles on hover, 4:3 covers, and a copy guard](0012-gallery-hover-titles-and-copy-guard.md) - Hover-only centered cover titles, 4:3 covers, pointer cursors, EXIF label removed, native copy guard.
* [0011 — SEO, metadata, and route loading](0011-seo-and-route-loading.md) - Metadata hook, static sitemap, lazy routes, chunks.
* [0010 — Breadcrumb lives in the navbar on desktop](0010-navbar-breadcrumb.md) - Navbar breadcrumb, hidden on mobile; no in-page breadcrumb.
* [0009 — Masonry collection feed with hover captions](0009-masonry-feed-hover-captions.md) - Masonry layout and hover/focus caption reveal.
* [0008 — Visual refinements](0008-visual-refinements.md) - Fonts, hover states, covers, footer, back-to-top and mobile drawer.
* [0007 — Home renders the gallery grid](0007-home-gallery-grid.md) - `/` and `/gallery` share the 9-cover grid; no redirect.
* [0006 — Adopt Material UI 9](0006-adopt-mui-9.md) - MUI 9.5 family and the v9 API migrations.
* [0005 — Dependency refresh policy](0005-dependency-refresh-policy.md) - In-range now, majors deferred, no force fixes.
* [0004 — Wiki layout under docs/wiki](0004-wiki-layout.md) - Splits raw and wiki into siblings and fixes the section layout.
* [0003 — Exact look & feel, modern implementation](0003-exact-look-and-feel.md) - Resolves the "pixel clone vs reinterpretation" ambiguity in favor of visual parity.
* [0002 — Archive blueprint.md as a raw source](0002-archive-blueprint.md) - Removes the stale root blueprint from the working set.
* [0001 — Knowledge base and agent schema](0001-knowledge-base-and-agent-schema.md) - Adopts an OKF v0.2 wiki, immutable raw layer, and one shared agent schema.
