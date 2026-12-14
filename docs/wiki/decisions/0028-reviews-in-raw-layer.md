---
type: Decision
title: "0028 — Keep review reports under docs/raw/reviews"
description: "Use docs/raw/reviews as the single canonical home for audit and implementation reports, remove the duplicate wiki section, and link to it from the bundle."
tags: [decision, wiki, reviews, raw, structure, llm-wiki]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-11T00:00:00Z }
sources:
  - id: decision-0004
    resource: 0004-wiki-layout.md
    title: Wiki layout under docs/wiki
  - id: decision-0001
    resource: 0001-knowledge-base-and-agent-schema.md
    title: Knowledge base and agent schema
---

# 0028 — Keep review reports under docs/raw/reviews

> [!NOTE] Cross-layer links
> Point 4 records the link form in use at the time. Since [decision 0030](0030-wiki-self-contained-links.md), wiki pages reference reports as repo-relative code paths (`docs/raw/reviews/<file>`); the `../../wiki/...` direction from the reports is unchanged.

## Context

[Decision 0004](0004-wiki-layout.md) fixed the wiki sections as `concepts/`, `rules/`, `decisions/`, `sources/` and `reviews/`, all under `docs/wiki/`. On 2026-12-11 the working tree contained a second copy of all five review reports in `docs/raw/reviews/` and had deleted `docs/wiki/sources/` and `docs/wiki/reviews/` from the tree. The two review copies were byte-identical, so the duplication was accidental, not a content change.

The owner chose to keep the reports in `docs/raw/reviews/` and remove the wiki copy, making the raw layer the single canonical home for audits.

## Decision

1. **One canonical location.** Audit and implementation reports live in `docs/raw/reviews/`, with `index.md` as their directory listing.
2. **No wiki `reviews/` section.** `docs/wiki/reviews/` is deleted; the bundle's [Reviews section](../index.md#reviews) links to the raw reports.
3. **The raw index is maintained.** `docs/raw/index.md` lists every raw source and the reviews folder, so the immutable layer stays discoverable. The source documents themselves remain read-only.
4. **Cross-layer links are relative.** Review pages link into the bundle with `../../wiki/...`; wiki pages link to reports with `../raw/reviews/...` (root pages) or `../../raw/reviews/...` (section pages).
5. **Report frontmatter stays.** Each report keeps its OKF-style frontmatter (`type: Review`, `status`, `generated`, `sources`) even though it sits outside the bundle; the fields still describe provenance and lifecycle.
6. **AGENTS.md follows the decision.** The schema documents the raw exception and the review workflow.

## Consequences

Positive:

- There is exactly one copy of each report and one place to update it.
- The wiki index no longer has a section whose pages are missing.
- Raw intake and audit evidence sit together, which matches how the owner reads the project history.

Negative:

- `docs/raw/` is no longer strictly immutable: `index.md` and `reviews/` are maintained, while the source files remain read-only. AGENTS.md spells this out.
- Review pages leave the OKF bundle, so a bundle-only validator will not see them. The wiki index links to them explicitly.
- Links from the raw layer into the bundle are a second cross-layer direction; both directions must stay relative and are checked during the audit.

## Alternatives rejected

- **Keep `docs/wiki/reviews/` and delete `docs/raw/reviews/`.** Rejected by the owner, who wants the reports in the raw layer.
- **Keep both copies.** Rejected: identical copies drift and double every future edit.
- **Move the reports to `docs/wiki/sources/`.** Rejected: they are audits, not inputs, and the owner chose the raw folder.

## Links

- [Bundle index](../index.md)
- Raw index (`docs/raw/index.md`)
- Reviews index (`docs/raw/reviews/index.md`)
- [Decision 0004 — Wiki layout under docs/wiki](0004-wiki-layout.md)
- [Decision 0027 — Adopt OKF v0.3](0027-adopt-okf-v0-3.md)
