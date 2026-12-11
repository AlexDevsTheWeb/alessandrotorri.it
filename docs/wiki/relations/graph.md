---
type: Reference
title: Relation Map
description: "Register of entity, invariant, decision and relation edges; OKF links and path fields are the source of truth."
tags: [relations, graph, wiki, okf, decisions]
status: stable
generated: { by: opencode/deepseek-v4.1-flash, at: 2026-12-11T00:00:00Z }
sources:
  - id: okf-v0-3
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format v0.3 specification
---

# Relation Map

The bundle graph is built from two kinds of directed edges (OKF v0.3 §6.4):

- a Markdown link from one concept to another;
- a path field such as `sources[].resource` that resolves to a concept.

The directory tree supplies the only implicit parent/child structure; links are untyped relationships and the surrounding prose says what they mean.

## Current edges

| From | Relation | To |
|------|----------|----|
| [Overview](../overview.md) | synthesizes | [Rebuild Plan](../rebuild-plan.md), [Decisions](../decisions/index.md), [Concepts](../concepts/index.md), [Rules](../rules/index.md) |
| [Rebuild Plan](../rebuild-plan.md) | is planned by | [Decision 0025](../decisions/0025-release-v1-and-ci-cd.md), [Decision 0026](../decisions/0026-firebase-credentials-and-workflow-consolidation.md) |
| [Source summaries](../sources/index.md) | feed | [Concepts](../concepts/index.md), [Decisions](../decisions/index.md) |
| [Reviews](../../raw/reviews/index.md) | audit | [Rebuild Plan](../rebuild-plan.md), [Concepts](../concepts/index.md) |

## Convention

Record a new edge by writing the link in the concept body or by pointing a path field at the target. Do not maintain a separate machine-readable graph: the Markdown and frontmatter are the graph.
