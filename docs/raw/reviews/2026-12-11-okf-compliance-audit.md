---
type: Review
title: "2026-12-11 — OKF v0.3 and llm-wiki compliance audit"
description: "Restored the deleted bundle pages, moved reviews to the raw layer, migrated the bundle to OKF v0.3, and verified structure and links."
tags: [review, audit, okf, llm-wiki, compliance, wiki, links]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-11T00:00:00Z }
sources:
  - id: okf-v0-3
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.3 specification
  - id: decision-0027
    resource: ../../wiki/decisions/0027-adopt-okf-v0-3.md
    title: Adopt OKF v0.3
  - id: decision-0028
    resource: ../../wiki/decisions/0028-reviews-in-raw-layer.md
    title: Keep review reports under docs/raw/reviews
---

# 2026-12-11 — OKF v0.3 and llm-wiki compliance audit

## Findings

1. **Missing bundle pages.** All 23 files in `docs/wiki/sources/` and all five reports in `docs/wiki/reviews/` were deleted from the working tree (29 files, 1669 lines). Every source, decision and review link was broken.
2. **Duplicated reviews.** The five reports also existed byte-identically in `docs/raw/reviews/`, with an index that linked to the non-existent wiki paths.
3. **Invalid YAML.** [Decision 0003](../../wiki/decisions/0003-exact-look-and-feel.md) and the [layout-improvements summary](../../wiki/sources/2026-10-29-layout-improvements.md) had unquoted `: ` inside `description`, so neither frontmatter parsed.
4. **Stale indexes.** The root bundle index omitted [GitHub issue #14](../../wiki/sources/2026-11-07-gh-issue-14.md), listed decisions out of order, and did not list the relation page. `docs/raw/index.md` listed only 3 of 9 sources.
5. **Non-conformant relation page.** `docs/wiki/relations/graph.md` used `type: RelationSet`, `status: Active` and no `generated` metadata, and was orphaned.
6. **Version drift.** The bundle declared OKF v0.2 after the upstream repository moved to `open-knowledge-format/open-knowledge-format` and v0.3.

## Changes

- Restored the deleted sources and reports from git; the raw copies are now canonical ([Decision 0028](../../wiki/decisions/0028-reviews-in-raw-layer.md)).
- Removed `docs/wiki/reviews/` and repointed every link: root wiki pages use `../raw/reviews/...`, section pages use `../../raw/reviews/...`, reports use `../../wiki/...`.
- Migrated to OKF v0.3 ([Decision 0027](../../wiki/decisions/0027-adopt-okf-v0-3.md)): root `okf_version`, `title`/`description`, `superseded_by` on the deprecated roadmap, normalized lifecycle values.
- Quoted the two broken `description` scalars and normalized the relation page to `type: Reference`, `status: stable`.
- Updated `docs/wiki/index.md`, `docs/wiki/decisions/index.md`, `docs/raw/index.md`, `docs/raw/README.md`, `AGENTS.md`, the workflow playbook, the overview and the rebuild plan.

## Verification

- 76 bundle `.md` files parse; every non-reserved page has a `type`, a valid `status`, `generated.by`/`generated.at`, and every `sources` entry has a `resource`.
- 0 broken internal links across `docs/` (wiki links, raw references, and report links into the bundle).
- 0 orphan pages: every concept is reachable from the root index or its section index.
- No duplicate top-level frontmatter keys.
- `docs/raw/index.md` lists all nine source documents and the five reports.

## Follow-up (same day)

A path-resolving llm-wiki linter still reported 70 pages as "not linked from wiki/index.md": the index linked them as `/sources/...`, and joining that to the index directory points outside the bundle. All 931 internal links and path fields were converted to file-relative targets and root-absolute links are now banned ([Decision 0029](../../wiki/decisions/0029-relative-wiki-links.md)). `npm run lint:docs` enforces index coverage, resolvable links, frontmatter and raw index coverage, and CI runs it in the `verify` job.

## Follow-ups

- No OKF validator runs in CI; the structural checks above are manual scripts.
- `docs/raw/README.md` was repurposed from an external scaffold to describe the actual raw layer.
- The untracked `.engine/` directory is outside the documentation contract and was left untouched.
