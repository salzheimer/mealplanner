---
name: schema-drift-check
description: Compare Postgres enum/column definitions in infrastructure/postgres/*/init.sql against the C# enums and DTOs that claim to mirror them, and report drift. Use when reviewing schema changes, auditing CLAUDE.md accuracy, or before trusting a C# enum's values match the database.
---

# Schema Drift Check

CLAUDE.md's Constraints section requires C# enums in `Shared.Models` to mirror `init.sql`'s Postgres-native
enum types, and requires all shared enums/DTOs to live in `Shared.Models`, not individual services.

## Steps

1. Extract every `CREATE TYPE ... AS ENUM (...)` from `infrastructure/postgres/*/init.sql`.
2. Extract every `public enum` declaration from the C# codebase:
   ```bash
   grep -rn "public enum" --include="*.cs" . | grep -v -E "/(obj|bin)/"
   ```
3. For each Postgres enum type, find the C# enum that should mirror it and check:
   - It exists at all (flag if no corresponding C# enum is found).
   - Its values match, in the same order (Postgres enum ordinal order matters for `int`-mapped enums).
   - It lives in `Shared.Models`, not inside an individual service's `Models/` folder — flag violations of this
     constraint explicitly, quoting the CLAUDE.md line it violates.
4. Report findings as a table: Postgres type → expected C# enum → actual location → status (OK / missing /
   wrong location / value mismatch).
