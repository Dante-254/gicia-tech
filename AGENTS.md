# AGENTS.md

## Project shape
- Frontend: React 19 + Vite 7 (root `src/`, entry `src/main.tsx` → `src/App.tsx`).
- Backend: Express ESM app in `server/index.js` with its own `package.json`/`node_modules`.
- Data: Supabase (`projects`, `superusers` tables). Images: optional Cloudinary, local-disk fallback.

## Commands
- Frontend install/dev/build/lint: `npm install`, `npm run dev` (Vite, port 5173), `npm run build`, `npm run lint`.
- `npm run build` is the typecheck (`tsc -b && vite build`); there is no separate typecheck script.
- Backend (separate install): `cd server && npm install && npm start` (runs `node index.js`, `PORT` or 4000). No root script starts the backend.
- No test framework or test command exists; verify with `npm run lint && npm run build`.

## Environment
- Backend reads `server/.env`. The repo-root `.env.example` is the template for `server/.env` despite its location.
- `server/.env` contains real credentials and has been removed from the git index but kept locally; it is ignored and must never be re-added. Rotate any key that was previously committed.
- Backend exits immediately unless `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set.
- Frontend uses `VITE_API_BASE`; it is inlined at build time, so set it before building/redeploying. Empty means same-origin `/api`.
- `vite.config.ts` proxies `/api` and `/project-images` to `http://localhost:4000` for local dev.
- Contact form: `src/components/ContactForm.tsx` posts to `VITE_CONTACT_ENDPOINT` or `/api/contact`. Backend route is `POST /api/contact`; Vercel serverless equivalent is `api/contact.js`; both use `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
- Frontend SEO defaults use `VITE_SITE_URL`; per-page metadata is set client-side in `src/lib/seo.ts`.
- Production CORS only allows origins in comma-separated `FRONTEND_ORIGIN` (trailing slashes normalized).
- Auth: `POST /api/superusers/login` returns a JWT (8h). Frontend stores it in `localStorage` as `gicia_token`/`gicia_user` and sends `Authorization: Bearer ...` for writes/uploads.

## Architecture notes
- Routing is React Router in `src/App.tsx`: `/`, `/services`, `/projects`, `/projects/:slug`, `/about`, `/contact`, `/privacy`, `/admin`, `*`. Pages are lazy-loaded.
- `Home` and `Projects` each fetch `/api/projects` independently. Relative image paths are prefixed with `VITE_API_BASE` via `src/lib/api.ts`.
- React Bits/shadcn components live in `src/components/`; `components.json` exists but Tailwind is not installed. Installed React Bits components use their CSS variants.
- Vercel Analytics/Speed Insights are mounted in `src/main.tsx`.
- `vercel.json` provides SPA fallback so deep routes do not 404 on Vercel. `api/contact.js` is a Vercel function.
- Public SEO/PWA assets live in `public/`: `favicon.svg`, generated PNG favicons, `og-image.png`, `manifest.json`, `robots.txt`, `sitemap.xml`.
- Backend routes live in `server/index.js`: `/api/health`, `/api/config`, `/api/projects`, `/api/upload`, `/api/superusers`, `/api/superusers/login`, `/api/contact`.
- Project create/update/delete routes require JWT auth middleware. `POST /api/superusers` has no auth middleware despite its "protected" comment; treat it as publicly callable.
- One-off migration/check scripts in `server/` (`migrate_to_cloudinary.mjs`, `migrate_all_to_cloudinary_and_supabase.mjs`, `supabase_migrate.mjs`, `check_supabase.mjs`) are run directly with `node`; only `migrate-cloudinary` is an npm script.
- Uploads go through multer to `public/project-images`, then Cloudinary when `CLOUDINARY_*` is set; otherwise the file stays local and is served at `/project-images/...`.
- `server/db.json`, `db.json.bak*`, and `server/seed-*.sql` are legacy/migration artifacts. Runtime code uses Supabase, not these files.
- `src/lucide-react.d.ts` is an intentional type shim for a broken `lucide-react` export map; keep it.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax` (use `import type`).

## Deploy gotchas
- Frontend (Vercel): `npm run build`, output `dist`, requires `VITE_API_BASE` for the Express/Supabase API. Contact can use `api/contact.js` when `VITE_API_BASE` is empty; set `RESEND_API_KEY`/`CONTACT_*` in Vercel env.
- Backend lives in `server/`; root `render.yaml` must keep `rootDir: server` because the root `npm start` script does not exist.
- `DATABASE.md`/`DEPLOYMENT.md` are partially stale (mention `db.json`, MongoDB, and `password` column). Trust `server/index.js` (Supabase `password_hash`) over those docs.
