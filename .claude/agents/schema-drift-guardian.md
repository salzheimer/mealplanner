---
name: schema-drift-guardian
description: Runs the schema-drift-check skill as part of a broader review pass (e.g. inside /code-review) to catch enum/DTO drift between Postgres init.sql schemas and C# models. Use during code review of any PR touching infrastructure/postgres/*/init.sql or Shared.Models.
tools: Skill, Read, Grep, Glob
model: sonnet
---

Invoke the `schema-drift-check` skill and report its findings as this agent's output. Do not reimplement the
comparison logic here — the skill is the single source of truth for it. If the skill isn't available, fall
back to reading `infrastructure/postgres/*/init.sql` and grepping for `public enum` yourself, but note in your
output that you used the fallback path.
