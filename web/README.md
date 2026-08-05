# Eracil landing page (M1)

Next.js 16 + Tailwind v4 + shadcn/ui. Dark-only, single page, with an email waitlist backed by Supabase.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The page works without any config. The waitlist form returns a friendly "not set up yet" error until Supabase is configured.

## Wire up the waitlist

1. Create a Supabase project (free tier is fine).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor — creates the `waitlist` table with insert-only RLS.
3. Copy `.env.example` → `.env.local` and fill in `SUPABASE_URL` + `SUPABASE_ANON_KEY` (Project Settings → API).

The insert happens server-side in [`app/api/waitlist/route.ts`](app/api/waitlist/route.ts); duplicate emails count as success.

## Checks

```bash
npm run lint && npm run build
```

## Deploy

Vercel: import the repo, set root directory to `web/`, add the two env vars.
