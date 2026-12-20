# Malayali.exe (`മലയാളി.exe`) — Website, Admin CMS & Meta Leads CRM

Full-stack **Next.js (App Router) + MERN (MongoDB, Express MVC, React, Node.js)** platform built for `@malayali.exe`.

## Folder Structure (MVC Architecture)

- **`backend/`** — Express + Mongoose (Pure MVC):
  - `config/` — MongoDB & environment setup
  - `models/` — `Lead`, `MetaIntegration`, `WebhookLog`, `ServicePage`, `LocationPage` (14 Kerala districts), `Project`, `BlogPost`, `RedirectRule`, `SiteSettings`, `AdminUser`
  - `controllers/` — `authController`, `leadController`, `metaController`, `cmsController`, `publicController`, `analyticsController`
  - `routes/` — REST routes + `/api/webhooks/meta`
  - `services/` — Meta Graph API hydration & backfill, Meta Conversions API (CAPI), AES-256 secret encryption, Telegram/WhatsApp alerts, Next.js ISR revalidation, Kerala seeder
  - `middlewares/` — JWT auth guard, Meta `X-Hub-Signature-256` HMAC check, error handlers
- **`frontend/`** — Next.js App Router + Tailwind CSS:
  - `(public)/` — Home (`EN` / `Manglish` / `മലയാളം` vibe toggle, Chaya-Break Estimator, Value Ladder), `/services/[slug]`, `/kerala/[city]`, `/work`, `/guides`, `/contact`
  - SEO/AEO/GEO Routes — `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, dynamic `/opengraph-image`, JSON-LD `@graph`
  - `/admin/` — Protected Single Admin Panel (`Overview`, `Leads CRM`, `Meta Lead Ads`, `CMS & SEO Matrix`, `Brand & Security`)

## Running Locally

1. **Ensure MongoDB is running** on `mongodb://127.0.0.1:27017/malayaliexe` (or update `backend/.env` with your MongoDB Atlas URI).
2. **Backend (Terminal 1):**
   ```powershell
   cd backend
   npm run seed   # Seeds 4 services, 14 Kerala districts, case studies, guides & admin login
   npm run dev    # Runs Express API on http://localhost:5000
   ```
3. **Frontend (Terminal 2):**
   ```powershell
   cd frontend
   npm run dev    # Runs Next.js website & /admin on http://localhost:3000
   ```

## Default Admin Login
- **URL:** `http://localhost:3000/admin/login`
- **Email:** `admin@malayaliexe.in`
- **Password:** `Malayali@2026!` *(change immediately inside Admin → Brand & Security)*

## Connecting Meta Lead Ads
1. Deploy your backend with HTTPS (or use ngrok/Cloudflare Tunnel locally).
2. Open **Admin → Meta Lead Ads** (`/admin/integrations/meta`).
3. Copy the **Callback URL** (`<backend>/api/webhooks/meta`) and **Verify Token** into Meta App Dashboard → Webhooks → Page → subscribe to `leadgen`.
4. Paste your **Facebook Page ID**, **System User Page Access Token**, **App Secret**, and optional **Pixel ID (CAPI)** in Admin, then click **Discover Meta Forms**.
