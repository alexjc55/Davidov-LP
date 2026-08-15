---
name: DAVIDOV Admin CMS conventions
description: How the admin panel, admin API, and media serving are structured; keep admin config fields in sync with what public components actually render.
---

- Admin API (`/api/admin/*`) is plain fetch + zod, deliberately NOT in OpenAPI; public reads stay typed via codegen.
- Auth: single ADMIN_PASSWORD secret + stateless HMAC cookie signed with SESSION_SECRET (12h). No session store.
- Admin UI is config-driven (`pages/admin/config.ts` field lists). **Rule:** only expose fields the public components actually render — a code review failed once because admin persisted hero/positioning fields the site ignored. When adding a field to admin, wire it into the public component in the same change.
- Uploaded media is served via `GET /api/media/*` → public object storage; URLs stored in DB are `/api/media/media/<uuid>.<ext>`.
- Lifecycle table's `isVisible` is the publish flag (admin labels it "מפורסם").
- Public sections fall back to `src/data/*.ts` defaults when API returns empty.
