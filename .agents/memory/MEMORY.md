# Memory index

- [OpenAPI codegen gotchas](openapi-codegen-gotchas.md) — use `type: number` (never `integer`) in openapi.yaml; codegen script lives in the api-spec package.
- Home page screenshots always catch the preloader overlay; verify home sections via code/tsc or screenshot non-home routes instead.
- PDF drawing previews are generated with `pdftoppm` into `artifacts/davidov-web/public/drawings/previews/`; regenerate when new PDFs are added.
