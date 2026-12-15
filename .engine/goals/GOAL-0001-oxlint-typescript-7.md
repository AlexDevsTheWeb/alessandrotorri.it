---
id: GOAL-0001
title: Adopt oxlint and upgrade to TypeScript 7
status: ready
risk_tier: auto
prerequisites: []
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
