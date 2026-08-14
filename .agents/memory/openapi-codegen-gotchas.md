---
name: OpenAPI codegen gotchas
description: Quirks of the orval codegen flow from lib/api-spec/openapi.yaml
---

- Integers in the OpenAPI spec must be declared `type: number`, not `type: integer`. **Why:** orval emits `zod.int()`, which does not exist on the zod v3 main export used by the generated `api-zod` package, breaking the build. **How to apply:** whenever editing `lib/api-spec/openapi.yaml`, use `number` for numeric fields, then run `pnpm --filter @workspace/api-spec run codegen` (there is no root `codegen` script).
