---
id: GOAL-0001
title: Adopt oxlint and upgrade to TypeScript 7
status: ready
risk_tier: auto
prerequisites: []
source_sha256: 7c313e396601aebdf613e19c9d5fd54c3789f60e4bea3d7e6f13a74a2fae45fc
okf_targets:
    - decisions/0015-dependency-majors-batch.md
---

# GOAL-0001 — Adopt oxlint and upgrade to TypeScript 7

## 1. Context & Objective Follow-up from Issue #20.

Replace eslint with oxlint to resolve compatibility blockers with TypeScript 7.x, then upgrade TypeScript to version 7.x.

## 2. Scope & Acceptance Criteria

- [ ] Remove ESLint dependencies and configuration files.
- [ ] Install and configure `oxlint` for linting.
- [ ] Upgrade TypeScript to version 7.x in `package.json`.
- [ ] Ensure `npm run lint` and `npm run build` both exit with status 0.
- [ ] MANDATORY DOCUMENTATION TASK: Edit `docs/wiki/decisions/0015-dependency-majors-batch.md` and append a decision record documenting the adoption of oxlint and upgrade to TypeScript 7.

## 3. Rollback Plan

Discard the ephemeral worktree branch and return to main baseline.
