# Gicia Technologies

Marketing website for **Gicia Technologies**, a software, cloud and mobile development company based in Nairobi, Kenya.

## Stack

- Frontend: React 19, Vite 7, TypeScript, React Router, plain CSS
- Motion/UI: React Bits components (Aurora, SplitText, CountUp, SpotlightCard, ShinyText, FadeContent, Magnet)
- Backend: Express ESM in `server/` with Supabase (`projects`, `superusers`)
- Images: Cloudinary when configured, otherwise local `public/project-images`
- Analytics: Vercel Analytics and Speed Insights
- Contact delivery: Resend via `server/index.js` or the Vercel function `api/contact.js`

## Local development

```bash
npm install
npm run dev        # frontend on http://localhost:5173
```

The Vite dev server proxies `/api` and `/project-images` to `http://localhost:4000`.

```bash
cd server
npm install
npm start          # backend on PORT or 4000
```

`server/.env` requires `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `JWT_SECRET`. See `.env.example` for all frontend, backend and contact-form variables.

## Checks

```bash
npm run lint
npm run build      # tsc -b && vite build
```

There is no test framework configured.

## Routes

`/`, `/services`, `/projects`, `/projects/:slug`, `/about`, `/contact`, `/privacy`, `/admin`.

Project create/update/delete flows require the owner JWT issued by `POST /api/superusers/login`.

## Deploy

- Frontend on Vercel: build with `npm run build`, output `dist`. Set `VITE_SITE_URL` and `VITE_API_BASE` (backend URL) in Vercel env.
- Contact form can use `api/contact.js` when `VITE_API_BASE` is empty; set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
- Backend on Render: root directory must be `server` (the committed `render.yaml` needs that adjustment).
- `vercel.json` supplies the SPA fallback for deep routes.
