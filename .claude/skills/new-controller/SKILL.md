---
name: new-controller
description: Scaffold a new ASP.NET Core controller pre-wired to this repo's API & Controller Standards (return types, error namespaces, route conventions, sharing surface). User-invoked only.
disable-model-invocation: true
---

# New Controller Scaffold

Ask the user for: service name, controller name, resource name, and whether it's a shareable resource.

Generate a controller following CLAUDE.md's "API & Controller Standards" exactly:
- `[ApiController]` + `[Route("api/[controller]")]`, single class-level `[Authorize]` (no per-action repeats
  unless the action needs `[AllowAnonymous]` or different auth).
- Every action returns `IActionResult` via `HandleResult<T>()` — never `Result<T>` directly.
- Use the correct error namespace for the controller name (reuse this exact mapping from CLAUDE.md):
  - `PlansController` → `PlanningErrors`
  - `MealPlanController` → `MealPlanErrors`
  - `MealController` → `MealErrors`
  - `RecipesController` → `RecipeErrors`
  - `AuthController` / `PermissionController` → `UserErrors` / `PermissionErrors`
  - For a new controller not in this list, ask the user what error namespace it should use rather than guessing.
- No verbs in route segments; PUT/DELETE include `{id}` in the route template; don't repeat the controller name
  inside `[Http*]` templates (route already has it via `[Route("api/[controller]")]`).
- If shareable: generate all three of grant (POST), revoke (DELETE), and shared-with-me (GET) — never just one.
- Match the auth-failure type to the success-path type (e.g. an early-return failure must use the same
  `Result<T>` shape the method returns on success).

Place the file at `services/<ServiceName>/src/Controllers/<Name>Controller.cs`, matching existing controller
style in that service (check one existing controller in the target service for local conventions like
constructor injection style before writing).
