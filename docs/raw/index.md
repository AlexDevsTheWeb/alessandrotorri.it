# Raw Sources

Immutable source material for the alessandrotorri.it knowledge bundle. Source documents in this directory are never edited by agents; the wiki layer (`docs/wiki/sources/`, `docs/wiki/concepts/`, `docs/wiki/decisions/`) summarizes and interprets them. Two maintained exceptions, recorded in [decision 0028](../wiki/decisions/0028-reviews-in-raw-layer.md), are this index and the [`reviews/`](reviews/index.md) folder.

These files are the llm-wiki **source layer**, not OKF concepts: they carry no frontmatter on purpose and are excluded from OKF structural conformance. Do not add frontmatter, reformat, or "fix" them.

* [2026-11-21 — Firebase Hosting and CI/CD fix](2026-11-21-firebase-fix-prompt.md) - Prompt and evidence for the credential, rules and build-environment repair.
* [2026-11-19 — Release v1.0.0](2026-11-19-v1.0.md) - Release and CI/CD specification for version 1.0.0.
* [2026-11-17 — Admin galleries v2](2026-11-17-admin-galleries-v2.md) - Image catalog, GitHub discovery, covers, featured galleries and layout controls.
* [2026-11-16 — Firestore check](2026-11-16-firestore-check.md) - Report of "Missing or insufficient permissions" on gallery writes.
* [2026-11-16 — Admin galleries](2026-11-16-admin-galleries.md) - Gallery management specification built on Firestore and static repository images.
* [2026-11-07 — UI improvement](2026-11-07-ui-improvement.md) - Owner feedback on gallery cursors, hover titles, covers, spacing and copy protection.
* [2026-10-29 — Layout improvements](2026-10-29-layout-improvements.md) - Owner feedback on fonts, hover, cards, footer, mobile header and drawer.
* [2026-10-29 — Personal Website Rebuild](2026-10-29-rebuild.md) - Owner charter: exact look & feel, administrator section, wiki/agent operating model, staged execution order.
* [2026-03-03 — Photography Portfolio Blueprint](2026-03-03-blueprint.md) - Original build blueprint. Historical; superseded by the Rebuild Plan.

## Reviews

Audit and implementation reports live in [`reviews/`](reviews/index.md) (decision 0028), newest first.

* [2026-12-11 — OKF v0.3 and llm-wiki compliance audit](reviews/2026-12-11-okf-compliance-audit.md) - Restored deleted bundle pages, moved reviews to the raw layer, migrated to OKF v0.3, verified structure and links.
* [2026-11-19 — v1.0.0 release report](reviews/2026-11-19-v1.0.0-release.md) - Delivered capabilities, release mechanics, verification, contradictions and post-merge checklist.
* [2026-11-17 — Image catalog and layout implementation report](reviews/2026-11-17-image-catalog-implementation.md) - Delivered scope, verification evidence, deviations, risks and follow-ups.
* [2026-11-16 — Admin galleries implementation report](reviews/2026-11-16-admin-galleries-implementation.md) - What shipped, verification evidence, deviations, risks and follow-ups.
* [2026-11-07 — Open items and library review](reviews/2026-11-07-open-items.md) - Disposition of every open item, library status, accepted risks.
* [2026-10-29 — Docs and baseline audit](reviews/2026-10-29-docs-audit.md) - Keep/update/archive verdicts and baseline fix.

See also: [Source summaries](../wiki/sources/index.md), [Knowledge bundle index](../wiki/index.md).
