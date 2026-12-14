# AGENTS.md — Operating Schema

Canonical instructions for every AI agent working on this repository: Claude Code, OpenCode, Pi, Codex, Gemini, Cursor, or anything else. `CLAUDE.md` and `GEMINI.md` point here. If a tool-specific file conflicts with this one, **this file wins**.

## 1. What this repo is

Photography portfolio for Alessandro Torri (landscape / long-exposure), rebuilt from the live Adobe Portfolio site at <https://www.alessandrotorri.it>. React 19 + Vite + TypeScript + MUI 7 + Zustand + Firebase. The public site is being rebuilt first; the existing `/admin` section is preserved and finished afterwards.

## 2. Read order (every session)

1. This file.
2. [`docs/wiki/index.md`](docs/wiki/index.md) — bundle catalog.
3. [`docs/wiki/overview.md`](docs/wiki/overview.md) — current state and contradictions.
4. [`docs/wiki/rebuild-plan.md`](docs/wiki/rebuild-plan.md) — phases, status table, resume protocol.
5. [`docs/wiki/rules/workflow.md`](docs/wiki/rules/workflow.md) and the rest of [`docs/wiki/rules/`](docs/wiki/rules/index.md).
6. The source or code files you are about to change.

Do not start coding before this. If the wiki and the code disagree, the code is evidence and the wiki must be corrected in the same change.

## 3. Three layers

| Layer | Path | Ownership |
|-------|------|-----------|
| Raw sources | `docs/raw/` | Human-curated source documents, **immutable**. `index.md` and `reviews/` are maintained (decision 0028). |
| Wiki | `docs/wiki/` | Agent-owned. Summaries, concepts, decisions, rules. |
| Schema | `AGENTS.md` + `docs/wiki/rules/` | Co-evolves with the project. Update it when a convention changes. |

## 4. The usual loop

Use this for every new source in `docs/raw/`, every GitHub issue, every feature, and every bug. The same procedure lives in [`docs/wiki/rules/workflow.md`](docs/wiki/rules/workflow.md) and in the [`.agents/skills/usual-loop`](.agents/skills/usual-loop/SKILL.md) skill.

1. **Read** — the raw source, or the GitHub issue fetched with `gh issue view <n> --comments`, then the read order above. The user may drop any useful document in `docs/raw/` or point you at an issue URL; both are valid inputs.
2. **Analyze** — summarize it, extract requirements, list affected docs/code, and flag contradictions with evidence.
3. **Plan** — write the plan (update `docs/wiki/rebuild-plan.md` or create a decision record). State scope, files, acceptance criteria, and what is explicitly out of scope.
4. **Implement** — branch, small conventional commits, code + docs together, `npm run lint && npm run lint:docs && npm run build`.
5. **Update the wiki** — add a source summary (raw file or issue), update every concept touched, update `docs/wiki/index.md`, append to `docs/wiki/log.md`, record decisions.
6. **Draft PR** — push and open a draft PR with the checklist; link the issue.

Definition of done: lint green, build green, wiki consistent, log updated, PR open as draft, no secrets or generated artifacts staged.

## 5. Non-negotiables

- **No comments** in new code unless explicitly requested.
- **No new dependencies** without approval. Check `package.json` first.
- **MUI only** — `sx` prop or Emotion `styled()`. No Tailwind, CSS Modules, or Sass.
- **TypeScript strict** — no `any`, no incomplete interfaces. Prefer `interface`.
- **Zustand** for app state. No Redux, no new Context stores.
- **File naming** — `*.layout.tsx`, `*.component.tsx`, `*.types.ts`, `*Store.ts`.
- **Language** — UI copy is Italian (Gallerie, collection titles, captions). Code identifiers, comments-free code, and documentation are English.
- **No secrets** — never commit `.env`, keys, tokens, or downloaded credentials. `.env` stays gitignored.
- **No generated artifacts** — never commit `node_modules/` or `dist/`.
- **Raw is read-only** — never edit or delete a source document under `docs/raw/`. Only `docs/raw/index.md` and `docs/raw/reviews/` are maintained (decision 0028).
- **One logical change per commit** — Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `style:`).

## 6. Wiki contract (llm-wiki + OKF v0.3)

The wiki follows the [llm-wiki three-layer pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) and is an [OKF v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md) bundle.

- Every non-reserved `*.md` file in `docs/wiki/` starts with parseable YAML frontmatter containing a non-empty `type`; quote any scalar that contains `: `.
- `docs/raw/` sits outside the bundle: it is the llm-wiki source layer. Source documents never carry frontmatter and are read-only. Two maintained exceptions (decision 0028): `docs/raw/index.md` catalogues the layer, and `docs/raw/reviews/` holds the audit reports.
- `index.md` and `log.md` are reserved: no frontmatter, except `okf_version: "0.3"` (plus optional `title`/`description`/`license`) on the bundle-root `index.md`.
- Internal links are **file-relative** (`../concepts/tech-stack.md`, `sources/index.md`), never root-absolute (`/sources/...`): llm-wiki linters resolve `index.md` links from the index directory, so a leading slash points outside the bundle. **Nothing in `docs/wiki/` may climb out of the bundle with `..`** (decision 0030): the sibling raw layer and `AGENTS.md` are referenced as repo-relative code paths in prose (`docs/raw/2026-10-29-rebuild.md`, `AGENTS.md`) and in `resource` fields (`docs/raw/<file>`), never as hyperlinks. Reports inside `docs/raw/reviews/` still link back with `../../wiki/...`; that direction sits outside the bundle and only has to resolve.
- Run `npm run lint:docs` — it enforces index coverage, resolvable relative links, frontmatter and no root-absolute links.
- Lifecycle `status` is one of `draft`, `stable`, `deprecated`; a deprecated page points at its replacement with `superseded_by`.
- Page types in use: `Overview`, `Plan`, `Architecture`, `Reference`, `Playbook`, `Roadmap`, `Source Summary`, `Decision`, `Review`.
- Every new page must be linked from at least one other page and listed in the relevant `index.md`.
- New source → `docs/wiki/sources/YYYY-MM-DD-slug.md` plus updates to every concept it touches. For a GitHub issue, use the ingest date and link the issue URL in `sources[].resource`.
- New decision → `docs/wiki/decisions/NNNN-slug.md` plus an entry in `docs/wiki/decisions/index.md`.
- New review → `docs/raw/reviews/YYYY-MM-DD-slug.md` plus an entry in `docs/raw/reviews/index.md` and the Reviews section of `docs/wiki/index.md`.
- Contradictions get a `> [!WARNING]` callout naming the conflicting pages; unresolved items get `> [!QUESTION]`.
- Append to `docs/wiki/log.md` (newest first, ISO dates) after every loop.

### Wiki organization (keep it this way)

```text
docs/
  raw/                     # llm-wiki source layer (read-only)
    index.md               # catalog of every source (maintained)
    reviews/               # audits and health checks + index.md (maintained, decision 0028)
    <source>.md            # immutable intake documents
  wiki/                    # OKF v0.3 bundle root
    index.md               # catalog: every page linked here or in a section index
    log.md                 # append-only history
    overview.md            # tier-1 synthesis (root-level, one only)
    rebuild-plan.md        # active plan (root-level, one only)
    concepts/              # architecture, systems, references
    rules/                 # agent schema, workflow, code/git conventions
    decisions/             # NNNN-slug.md + index.md
    sources/               # one summary per raw file or GitHub issue + index.md
    relations/             # bundle relation map + graph.md
```

- Do not create loose pages in `docs/wiki/`; only the four root files above live there. Everything else goes in a section.
- Put a page in the section that matches its type: behaviour → `rules/`, implementation knowledge → `concepts/`, a choice → `decisions/`, an input → `sources/`, an audit → `docs/raw/reviews/`.
- Every section has an `index.md`; update it and the root `index.md` when adding a page.
- Reuse and update existing pages before creating near-duplicates.
- If a page stops being current, set `status: deprecated` and link its replacement; do not silently delete history.

## 7. Branch, commit, PR

- Branches: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`. Default branch is `development`.
- Commits: Conventional Commits, imperative, no scope unless useful.
- Before committing: `npm run lint` and `npm run build` must pass.
- PRs: open as **draft** until verification is complete, target `development`, fill `.github/PULL_REQUEST_TEMPLATE.md`, link issues, and include the wiki/log updates.
- Use the GitHub CLI (`gh`) for issues, PRs, and Actions.

## 8. Verification

```bash
npm run lint
npm run lint:docs
npm run build
# manual: npm run dev → /, /gallery, /gallery/<slug>, /admin, /admin/gallery/<id> on desktop + 390px
```

Baseline is green as of 2026-10-29. If it is red, fix or document it before starting new work.

## 9. Current state and next

- **v1.0.0 release prepared 2026-11-19; deploy repaired 2026-11-21.** Version `1.0.0`; `ci.yml` runs lint, typecheck and build; `deploy.yml` deploys Firebase Hosting and the Firestore rules on `main` / `v*` tags; `preview.yml` deploys PR preview channels. `main` and the tag exist, but every `Deploy` run failed at the rules step with `403` on `firestore.googleapis.com`: the workflow used `FIREBASE_SERVICE_ACCOUNT`, while the key authorized on the project is `FIREBASE_SERVICE_ACCOUNT_ALESSANDROTORRI_IT`. Both workflows now accept either name (`FIREBASE_SERVICE_ACCOUNT_ALESSANDROTORRI_IT` first), validate the credential before deploying and remain exactly three files. The CI service account also needed `roles/firebaserules.admin`, granted 2026-11-21; the first live deploy then succeeded and `https://alessandrotorri-it.web.app` serves the app. `main` was reset to the `v1.0.0` commit on 2026-11-21, dropping the `firebase init` artifacts it had accumulated. See [`docs/raw/reviews/2026-11-19-v1.0.0-release.md`](docs/raw/reviews/2026-11-19-v1.0.0-release.md), [`docs/wiki/sources/2026-11-21-firebase-ci-cd.md`](docs/wiki/sources/2026-11-21-firebase-ci-cd.md) and [`docs/wiki/rules/release-deployment.md`](docs/wiki/rules/release-deployment.md).
- Public rebuild: phases 0–5 done. Admin gallery management done 2026-11-16 ([decision 0016](docs/wiki/decisions/0016-gallery-management.md)); image catalog, GitHub discovery, featured galleries and layout controls done 2026-11-17 ([decision 0018](docs/wiki/decisions/0018-image-catalog-and-layout.md)), with visibility, cover/spacing and featured sizing through 2026-11-19 ([decision 0024](docs/wiki/decisions/0024-featured-layout-logotype-admin-cleanup.md)). See [`docs/wiki/rebuild-plan.md`](docs/wiki/rebuild-plan.md).
- Knowledge foundation: done 2026-10-29 (wiki compliance, docs audit, agent schema, skills, green baseline).
- Wiki layout: `docs/wiki/` is the OKF bundle, sibling of `docs/raw/`; sections are fixed by decision 0004.
- Dependencies: in-range refresh done; MUI 9.5 adopted 2026-10-29; Vite 8, ESLint 10, uuid 14, globals 17 adopted 2026-11-07. TypeScript 7 is blocked by typescript-eslint and Firebase 13 is deferred (issue #6). The grpc advisory is cleared by a scoped override (issue #5, decision 0013).
- Next: smoke-test the live admin and an admin write, cut `www.alessandrotorri.it` over to Hosting, publish the GitHub Release `v1.0.0`, make `FIREBASE_SERVICE_ACCOUNT` valid or removed; continue committing photos to `public/galleries/`, indexing them and assigning galleries; deployed Lighthouse (issue #22); remaining majors (#20 / #21).
- Admin routes are behind `ProtectedRoute` and gated by `firestore.rules` (admins allowlist via `admins/{uid}`), issue #3. Any new admin route must sit under the same guard.
- Image metadata is the `images` catalog; galleries hold ordered `imageIds`, plus `coverImageId`, `isFeatured` and `layoutConfig`. Membership changes must keep `imageIds` and `galleryIds` in one batch through the services.
- Image files live in `public/galleries/` and are deployed with the site. There is no Firebase Storage path anymore.
- **Build environment:** `VITE_FIREBASE_*` values are inlined by Vite at build time and are **not** available from a gitignored `.env` on a runner. `deploy.yml` and `preview.yml` pass the six of them (`secrets.X || vars.X`) and fail before building when one is missing. A blank page with an empty `#root` means a bundle built without them.
- Firestore permission errors on gallery writes: follow [`docs/wiki/rules/firestore-permissions.md`](docs/wiki/rules/firestore-permissions.md). The admin preflights `admins/{uid}` and logs structured failures; do not relax the rules to work around a deployment mistake.
