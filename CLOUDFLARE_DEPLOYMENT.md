# Cloudflare Pages deployment

This frontend is exported as a static Next.js site. The API runs in the separate
backend Worker/Container project.

## Pages build settings

- Framework preset: **Next.js (Static HTML Export)**
- Root directory: repository root
- Build command: `npm run build:cloudflare`
- Build output directory: `out`
- Node.js version: 20 or newer

Add a build-time environment variable in Pages:

```text
NEXT_PUBLIC_BACKEND_API_BASE_URL=https://YOUR-BACKEND.WORKERS.DEV
```

For local development, copy `.env.example` to `.env.local`. The example points
to the local backend at `http://localhost:3001`. Do not use that local value in
Cloudflare Pages.

Use the backend Worker's actual HTTPS origin. This value is embedded in the
browser bundle at build time, so update it and rebuild when the Worker URL
changes. The backend's `CORS_ALLOW_ORIGINS` must include the Pages origin (and
any custom domain or preview origin that should access the API).

Cloudflare Pages does not inject this value at browser runtime. Set it before
the build; changing the Pages variable requires a new deployment.

The expert knowledge detail and edit pages use `?entryId=...` query parameters
because static export cannot generate paths for IDs that are created after
build time.
