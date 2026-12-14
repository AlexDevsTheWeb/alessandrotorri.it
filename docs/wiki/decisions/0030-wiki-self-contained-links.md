---
type: Decision
title: "0030 — Keep every wiki link inside the bundle"
description: "Ban links that climb out of docs/wiki with ..; reference docs/raw and AGENTS.md as repo-relative code paths so the bundle resolves on its own."
tags: [decision, wiki, links, lint, okf]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-14T00:00:00Z }
sources:
  - id: okf-v0-3
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.3 specification
  - id: decision-0029
    resource: 0029-relative-wiki-links.md
    title: Use file-relative links in the wiki
  - id: decision-0028
    resource: 0028-reviews-in-raw-layer.md
    title: Keep review reports under docs/raw/reviews
---

# 0030 — Keep every wiki link inside the bundle

## Context

[Decision 0029](0029-relative-wiki-links.md) made internal links file-relative, but left one documented exception: wiki pages reached the sibling raw layer with `../raw/...` (root pages) or `../../raw/...` (section pages), and one page reached `AGENTS.md` with `../../../AGENTS.md`. [Decision 0028](0028-reviews-in-raw-layer.md) had just moved every audit report into `docs/raw/reviews/`, which turned that exception from occasional into the most common cross-reference in the bundle: 48 body links plus 35 frontmatter `resource` values.

The exception contradicts the reason 0029 exists. A bundle that must climb out of its own directory is not portable: any consumer that copies `docs/wiki/` alone (a lint run, a published bundle, an OKF viewer, a path-resolving llm-wiki linter) resolves those targets against a parent that is not there. The links only work inside this checkout, and only while `docs/raw/` stays a sibling.

## Decision

1. **No link inside `docs/wiki/` leaves the bundle.** `..` may be used to move between wiki sections (`../concepts/page.md`, `../index.md`), never to reach `docs/raw/`, `AGENTS.md` or any other directory above the bundle root.
2. **Cross-layer references are repo-relative code paths.** Prose, tables and bullet lists name the target as inline code: `docs/raw/reviews/2026-10-29-docs-audit.md`, `docs/raw/2026-10-29-rebuild.md`, `AGENTS.md`. They are deliberately not hyperlinks, because a hyperlink here can only be an escaping relative path or an absolute URL that hard-codes the branch.
3. **Frontmatter `resource` fields follow the same rule.** Raw sources and cross-layer reports use `docs/raw/<file>`; in-bundle targets keep the file-relative form from 0029 (`0027-adopt-okf-v0-3.md`, `../rules/workflow.md`).
4. **The direction from the raw layer is unchanged.** Reports under `docs/raw/reviews/` still link into the bundle with `../../wiki/...`; they sit outside the bundle, so this rule does not apply to them, and `npm run lint:docs` checks that those targets resolve.
5. **One conversion, not a rewrite.** Link text, and therefore the sentence around it, kept its wording: the label `the release report` that pointed at `../raw/reviews/2026-11-19-v1.0.0-release.md` now reads as `the release report (docs/raw/reviews/2026-11-19-v1.0.0-release.md)`. The schema in `AGENTS.md` §6 and the [workflow playbook](../rules/workflow.md) now state the new form.

## Consequences

Positive:

- `docs/wiki/` resolves on its own; copying or publishing the directory no longer produces dead references.
- The bundle no longer depends on `docs/raw/` being a sibling with the same relative depth.
- Dependency versions and branches cannot rot the references; a code path is stable under a checkout.
- The rule is one sentence and mechanically checkable.

Negative:

- Cross-layer references are no longer clickable in a Markdown preview. A reader copies the path or opens it from the editor.
- Two notations coexist: links for in-bundle pages, code paths for everything outside. The reason has to be stated once per entry point (schema and playbook), which 0029 already required.
- ~~The lint script does not yet fail on an escaping link. It is a review rule until `scripts/check-docs.mjs` gains the check; the gap is recorded in [Rebuild Plan](../rebuild-plan.md).~~ Amended 2026-12-14: `scripts/check-docs.mjs` now reports `link escapes the bundle` for any link that resolves above `docs/wiki/`, so the rule is enforced by `npm run lint:docs` rather than by review.

## Alternatives rejected

- **Absolute GitHub URLs** (`https://github.com/AlexDevsTheWeb/alessandrotorri.it/blob/development/docs/raw/...`). Rejected: 83 references would hard-code the repository and branch, break in forks and on tags, and turn documentation into network calls.
- **Keep the documented exception.** Rejected: it is the exact failure mode 0029 fixed, one level up.
- **Copy the raw sources into the bundle.** Rejected: the raw layer is immutable and human-curated (`AGENTS.md` §3); duplicating it creates two sources of truth and a sync obligation.
- **Leave frontmatter `resource` values alone.** Rejected: they are the machine-readable half of the same reference and would keep climbing out of the bundle.

## Links

- [Bundle index](../index.md)
- [Log](../log.md)
- [Workflow](../rules/workflow.md)
- [Agent Rules](../rules/agent-rules.md)
- [Decision 0029 — Use file-relative links in the wiki](0029-relative-wiki-links.md)
- [Decision 0028 — Keep review reports under docs/raw/reviews](0028-reviews-in-raw-layer.md)
