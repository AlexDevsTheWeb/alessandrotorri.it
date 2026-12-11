---
type: Reference
title: Tech Stack
description: Frameworks, libraries, versions, and toolchain used in the project.
tags: [tech-stack, react, mui, firebase, vite, toolchain]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-10-29T00:00:00Z }
sources:
  - id: package-json
    resource: https://github.com/AlexDevsTheWeb/alessandrotorri.it/blob/development/package.json
    title: package.json
  - id: gh-issue-1
    resource: https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/1
    title: "Issue #1 — refresh dependencies after knowledge foundation"
  - id: gh-issue-6
    resource: https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/6
    title: "Issue #6 — evaluate dependency majors"
---

# Tech Stack

## Core

| Layer | Technology | Installed (2026-10-29) |
|-------|------------|------------------------|
| Runtime | Node.js | 22.23.3 |
| Package manager | npm | 10.9.9 |
| Framework | React | 19.3.1 |
| Language | TypeScript | 5.9.3 |
| Bundler | Vite | 8.3.6 (decision 0015) |
| UI library | MUI (Material-UI) | 9.5.0 |
| State | Zustand | 5.1.0 |
| Routing | React Router DOM | 7.18.5 |

Last in-range refresh: 2026-10-29 ([issue #1](https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/1)). MUI 9 adopted 2026-10-29 ([decision 0006](/decisions/0006-adopt-mui-9.md)). Vite 8, ESLint 10, uuid 14 and globals 17 adopted 2026-11-07 ([decision 0015](/decisions/0015-dependency-majors-batch.md)). Zustand moved to 5.1.0 and `@types/node` is aligned to the Node 22 line used by CI. TypeScript 7 is blocked by typescript-eslint ([issue #20](https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/20)) and Firebase 13 waits for the backend decision ([issue #21](https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/21)). Full register in the [open items review](../../raw/reviews/2026-11-07-open-items.md).

## Firebase

| Service | Package | Purpose |
|---------|---------|---------|
| Auth | `firebase` 12.19.0 | Google sign-in for the administrator |
| Firestore | `firebase` | Gallery metadata (public read, admin write) |

Image files are static assets in `public/galleries/`, not a Firebase service ([Decision 0016](/decisions/0016-gallery-management.md)).

> [!NOTE] Transitive advisory resolved
> `firebase@12.19.0 -> @firebase/firestore@4.17.2` pinned `@grpc/grpc-js@1.9.16`. A scoped `overrides` entry now resolves it to `1.14.7`, and `npm audit --omit=dev` is clean. The browser bundle does not include gRPC. See [Decision 0013](/decisions/0013-grpc-js-override.md) and [issue #5](https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/5).

Config is read from `VITE_FIREBASE_*` environment variables in `.env` (gitignored). See [Firebase Backend](/concepts/firebase-backend.md).

## Supporting libraries

| Library | Purpose |
|---------|---------|
| `@mui/lab` 9.0.0-beta.10 | Masonry layout for the collection feed |
| `@mui/icons-material` 9.5.0 | Icon set |
| `@mui/system` 9.5.0 + `@mui/utils` 9.5.0 | MUI primitives (transitive) |
| `@emotion/react` + `@emotion/styled` | CSS-in-JS (MUI dependency, unchanged) |
| `@hello-pangea/dnd` 18.0.1 | Drag-and-drop ordering in the admin (galleries and images) |
| `uuid` 14.0.3 | Stable ids for gallery image entries |

## MUI v9 migration notes

MUI v9 (no v8) removed deprecated APIs and system props. Current code follows the v9 rules:

- Use `sx` for spacing/layout on `Box`, `Grid`, and `Stack`; do not pass `my`, `alignItems`, `justifyContent`, etc. as top-level props.
- Use `slotProps.paper` on `Dialog`; `PaperProps` is gone.
- Add `nativeButton={false}` when a `Button` renders a React Router `Link`.
- `GridLegacy`, `MuiTouchRipple` theme entries, `disableEscapeKeyDown`, and the removed `*Outline` icon names must not be reintroduced.
- `Grid` `size={{ xs, sm, md }}` is the current API; no `item` prop.

## Dev tooling

- ESLint 10 flat config + typescript-eslint; `npm run lint`. TypeScript stays on 5.9.3 because typescript-eslint does not support TypeScript 7 yet ([decision 0015](/decisions/0015-dependency-majors-batch.md)).
- Vite 8 with `@vitejs/plugin-react` 6; `globals` 17 and `eslint-plugin-react-refresh` 0.5.
- `tsc -b && vite build`; `npm run build`.
- Lazy routes + `Suspense`/`ErrorBoundary`; MUI, React and Firebase manual chunks in `vite.config.ts`.
- `src/firebase.ts` is auth-only; `src/firebaseData.ts` exports the Firestore handle and is loaded with the admin routes or lazily by the public gallery read.
- GitHub Actions CI runs lint and build on push/PR (`.github/workflows/ci.yml`).
- GitHub CLI for issues, PRs, and Actions.

Firebase Studio / IDX was removed on 2026-10-29 (`.idx/` and the old `GEMINI.md` deleted). Do not document or reintroduce it.

## Dependency policy

- `package-lock.json` is the source of truth.
- No new dependencies without approval.
- In-range updates are applied in a dedicated loop; majors need a decision record and an individual branch.
- `npm outdated` is the starting point, not an instruction to upgrade everything.
- Never use `npm audit fix --force` when it downgrades a core package; document the advisory and track it instead.
- Current bundle note: no chunk exceeds 500 kB. Initial public load uses `index` (~20 kB), `react` (~276 kB), `mui` (~268 kB) and `firebase-core` (~158 kB); `firebase-data` (~426 kB) and the admin pages load only on admin routes. Deployed performance verification is [issue #22](https://github.com/AlexDevsTheWeb/alessandrotorri.it/issues/22).

## Related

- [Decision 0001 — Knowledge base and agent schema](/decisions/0001-knowledge-base-and-agent-schema.md)
- [Decision 0005 — Dependency refresh policy](/decisions/0005-dependency-refresh-policy.md)
- [Decision 0006 — Adopt Material UI 9](/decisions/0006-adopt-mui-9.md)
- [Decision 0011 — SEO and route loading](/decisions/0011-seo-and-route-loading.md)
- [SEO and Metadata](/concepts/seo-metadata.md)
- [Source summary — issue #1](/sources/2026-10-29-gh-issue-1.md)
- [Source summary — issue #6 MUI 9](/sources/2026-10-29-gh-issue-6.md)
- [Code Style](/rules/code-style.md)
- [Site Architecture](/concepts/site-architecture.md)
