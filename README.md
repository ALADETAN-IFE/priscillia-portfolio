# Priscilla Ijomah — Portfolio Monorepo

Monorepo for **Priscilla Ijomah**'s Product Design portfolio, combining the Next.js frontend with a Sanity Studio CMS so projects can be added, edited, and reordered without touching code.

## Repository Structure

```text
priscillia-portfolio/
├── portfolio/        # Next.js 16 + React 19 + Tailwind CSS v4 frontend (Vercel)
└── studio-figmora/   # Standalone Sanity Studio CMS (https://admin.sanity.studio/)
```

- **Live Portfolio:** https://figmora.vercel.app/
- **Content Studio:** https://admin.sanity.studio/ *(authorized project members only)*

---

## Local Development

### 1. Start the Portfolio (`portfolio/`)
Create `portfolio/.env.local` from `portfolio/.env.example`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=pqth86tg
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=your-secret-here
```

Install dependencies and run the dev server:
```bash
cd portfolio
pnpm install
pnpm dev
```
Open http://localhost:3000.

### 2. Start Sanity Studio (`studio-figmora/`)
```bash
cd studio-figmora
pnpm install
pnpm dev
```
Open http://localhost:3333.

*(On Windows networks with a local root CA, prefix Node/pnpm commands with `NODE_OPTIONS="--use-system-ca"` if TLS verification fails.)*

---

## Managing Projects (For the Portfolio Owner)

1. Go to https://admin.sanity.studio/ and sign in with your invited Sanity account.
2. Open **Projects** and click **+ Create** (or select an existing project to edit/delete).
3. Fill in the **Project Title**, **Category / Subtitle**, **Project Link**, **Description**, upload a **Cover Image**, choose **Tools Used** (or add **Custom Tools** with your own icon), and set **Display Order**.
4. Click **Publish** — the live site refreshes automatically via the `/api/revalidate` webhook.

---

## Deployment

### Vercel (`portfolio/`)
- **Root Directory:** `portfolio`
- **Environment Variables:**
  - `NEXT_PUBLIC_SANITY_PROJECT_ID` (`pqth86tg`)
  - `NEXT_PUBLIC_SANITY_DATASET` (`production`)
  - `SANITY_REVALIDATE_SECRET` (matches the `x-sanity-secret` header in your Sanity webhook)

### Sanity Studio (`studio-figmora/`)
Deploy schema or Studio updates with:
```bash
cd studio-figmora
pnpm dlx sanity deploy
```

### Sanity Webhook
- **URL:** `https://figmora.vercel.app/api/revalidate`
- **HTTP Method:** `POST`
- **Filter:** `_type == "project"`
- **Trigger on:** Create, Update, Delete
- **Header:** `x-sanity-secret: <SANITY_REVALIDATE_SECRET>`
