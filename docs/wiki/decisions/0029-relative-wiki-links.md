---
type: Decision
title: "0029 — Use file-relative links in the wiki"
description: "Ban root-absolute internal links so llm-wiki index linters resolve them, convert every wiki link, and enforce the rule with npm run lint:docs in CI."
tags: [decision, wiki, links, lint, okf, ci]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-11T00:00:00Z }
sources:
  - id: okf-v0-3
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.3 specification
  - id: llm-wiki-lint
    resource: https://github.com/toms-alpha-claw-bot/llm-wiki
    title: llm-wiki lint (index links resolved from the index directory)
  - id: decision-0027
    resource: 0027-adopt-okf-v0-3.md
    title: Adopt OKF v0.3
---

# 0029 — Use file-relative links in the wiki

> [!NOTE] Superseded exception
> This decision kept `../../raw/` as a documented cross-layer exception. [Decision 0030](0030-wiki-self-contained-links.md) removes it: nothing inside `docs/wiki/` climbs out of the bundle, and raw sources are repo-relative code paths. The file-relative rule for in-bundle links still applies.

## Context

OKF v0.3 accepts two in-bundle link forms: bundle-absolute (`/sources/page.md`) and file-relative (`sources/page.md` or `../sources/page.md`). The bundle used the absolute form everywhere.

A standard llm-wiki lint resolves every `index.md` link as `Path(index_file.parent) / target`. For a target that starts with `/`, that expression discards the parent and points at the filesystem root, so the target never matches. The audit reproduced the reported error exactly: **70 pages "not linked from wiki/index.md"**, one for every concept in the bundle, even though the index listed all of them.

This is not an OKF violation: absolute bundle-relative links are legal. It is a portability problem with the tooling that reads the bundle.

## Decision

1. **Internal links are file-relative.** Root pages use `sources/page.md`; section pages use `../sources/page.md` or a same-directory name. No internal link starts with `/`.
2. **Path fields follow the same rule.** `resource` and `superseded_by` values inside the bundle are file-relative. External URLs and the documented `../../raw/` / `../../wiki/` cross-layer references are unchanged.
3. **One conversion, not a rewrite.** The 931 internal links were converted mechanically; target pages, link text and frontmatter keys were not changed.
4. **CI enforces it.** `npm run lint:docs` (scripts/check-docs.mjs) checks:
   - every non-reserved wiki page is linked directly from `docs/wiki/index.md`;
   - every local link resolves, including links in `docs/raw/`;
   - no internal link is root-absolute;
   - frontmatter has `type`, a valid `status`, `generated.by`/`generated.at`, and no duplicate keys;
   - `docs/raw/index.md` lists every source and `docs/raw/reviews/index.md` lists every report.
   The `verify` job runs it between `lint` and `typecheck`.
5. **The schema changes with the decision.** The repository `AGENTS.md`, the [workflow playbook](../rules/workflow.md) and the [agent rules](../rules/agent-rules.md) now require `npm run lint:docs`.

## Consequences

Positive:

- Path-resolving llm-wiki linters no longer report false orphans.
- Links survive moving a page within its directory without a leading-slash rewrite.
- Index coverage, broken links and frontmatter drift are caught in CI, not by a manual audit.
- The rule is explicit, so future pages cannot reintroduce the pattern silently.

Negative:

- Deep pages carry `../` segments; this is normal and stays readable.
- The lint script is repo-local code and must evolve with the schema.
- A bundle that is moved into a different directory is unaffected; absolute in-bundle links would have been stable there, but the relative form is the more portable trade-off for this repo.

## Alternatives rejected

- **Keep `/...` and configure the linter.** Rejected: the error came from a standard linter, and other tools use the same resolution.
- **Keep `/...` and add a custom resolver to the linter.** Rejected: it only fixes one consumer and leaves the wiki non-portable.
- **Convert only `index.md`.** Rejected: section indexes and body links would still be reported as broken by the same resolver.
- **Do nothing because OKF allows it.** Rejected: the owner needs the external validator to pass.

## Links

- [Bundle index](../index.md)
- [Log](../log.md)
- [Workflow](../rules/workflow.md)
- [Decision 0027 — Adopt OKF v0.3](0027-adopt-okf-v0-3.md)
- [Source summaries](../sources/index.md)
