---
type: Decision
title: "0027 — Adopt OKF v0.3"
description: "Move the knowledge bundle from OKF v0.2 to the current v0.3 spec: bundle metadata, path resolution, lifecycle vocabulary and deprecation fields."
tags: [decision, okf, wiki, metadata, lifecycle, compliance]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-11T00:00:00Z }
sources:
  - id: okf-v0-3
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.3 specification
  - id: okf-v0-2
    resource: https://github.com/GoogleCloudPlatform/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.2 specification (repository deprecated)
  - id: decision-0001
    resource: /decisions/0001-knowledge-base-and-agent-schema.md
    title: Knowledge base and agent schema
---

# 0027 — Adopt OKF v0.3

## Context

[Decision 0001](/decisions/0001-knowledge-base-and-agent-schema.md) adopted OKF v0.2. The GoogleCloudPlatform repository that hosted that spec is now deprecated and points to `open-knowledge-format/open-knowledge-format`, which publishes v0.3 as the current revision.

The 2026-12-11 compliance audit found the bundle was valid in substance but not in detail:

- `okf_version` still declared `"0.2"` and the root index carried no bundle metadata.
- Two concept pages had unquoted `: ` inside `description`, so their YAML did not parse.
- The deprecated roadmap had no `superseded_by` pointer.
- An untracked relation page used `status: Active`, outside the lifecycle vocabulary.

v0.3 also changes how a path field without a leading `/` resolves: from the directory of the file, not the bundle root. All existing `../../raw/...` and `/section/...` values already resolve correctly, so no concept URL had to change.

## Decision

1. **Target OKF v0.3.** The bundle-root `index.md` declares `okf_version: "0.3"` and carries `title` and `description` metadata.
2. **Keep the repo's page-type list.** Concepts keep the types already in use (`Overview`, `Plan`, `Architecture`, `Reference`, `Playbook`, `Roadmap`, `Source Summary`, `Decision`, `Review`). Unknown types remain valid under OKF, but a fixed list keeps navigation predictable.
3. **Validate the lifecycle vocabulary.** `status` must be `draft`, `stable` or `deprecated`; unknown values are corrected rather than tolerated.
4. **Use `superseded_by` for replacements.** Deprecated concepts point at the page that replaces them; the roadmap points at the [Rebuild Plan](/rebuild-plan.md).
5. **Quote ambiguous YAML scalars.** Any `description` or `title` containing `: ` is quoted so the block always parses as YAML 1.2.
6. **Record the version change as a decision, not a rewrite.** [Decision 0001](/decisions/0001-knowledge-base-and-agent-schema.md) stays as the record of the original v0.2 adoption and links here.
7. **Reviews follow Decision 0028.** Their canonical location is `docs/raw/reviews/`, not a wiki section.

## Consequences

Positive:

- The bundle declares the revision it actually targets and exposes metadata for bundle selection.
- Frontmatter parses everywhere, so indexers and validators see every concept.
- Deprecated pages have a machine-readable replacement.
- Path resolution is unambiguous under v0.3.

Negative:

- The v0.3 upgrade is recorded as an additive decision; old decisions that mention v0.2 are now historical and must be read with 0001 in mind.
- The audit has to enforce the lifecycle vocabulary manually because no OKF validator runs in CI.

## Links

- [Overview](/overview.md)
- [Rebuild Plan](/rebuild-plan.md)
- [Decision 0001 — Knowledge base and agent schema](/decisions/0001-knowledge-base-and-agent-schema.md)
- [Decision 0028 — Keep review reports under docs/raw/reviews](/decisions/0028-reviews-in-raw-layer.md)
