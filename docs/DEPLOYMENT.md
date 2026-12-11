# Production deployment

This runbook prepares a production Supabase project and deploys `apps/web` to Vercel. It does not require or permit committing credentials.

## 1. Create the Supabase production project

1. Create a dedicated production project in the intended region.
2. Link the local repository with `pnpm exec supabase link --project-ref <project-ref>`.
3. Review pending changes with `pnpm exec supabase db push --dry-run`.
4. Apply migrations with `pnpm exec supabase db push`. Do not run `supabase/seed.sql` in production; it contains local demo credentials and records.
5. Run the database linter against the linked project and verify Row Level Security remains enabled on every tenant table.

In Supabase Auth URL Configuration, set **Site URL** to the exact production origin. Add these Redirect URLs:

- `https://<production-domain>/auth/callback`
- `http://localhost:3000/auth/callback`
- `https://*-<vercel-team-or-account-slug>.vercel.app/**` only if passwordless authentication must work on previews

Use an exact callback path for production. Keep preview wildcards scoped to the Vercel account slug.

## 2. Create the Vercel project

1. Import `viswanthreddy/qgritai` from GitHub.
2. Set the project **Root Directory** to `apps/web` and keep source files outside the root directory included so the shared `packages/ui` workspace is available.
3. Use the Next.js framework preset and pnpm detected from the repository lockfile.
4. Configure Production environment variables:

   - `NEXT_PUBLIC_SITE_URL=https://<production-domain>`
   - `NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=<project-publishable-or-anon-key>`
   - `SUPABASE_SERVICE_ROLE_KEY=<server-only-project-service-role-key>`
   - `RESEND_API_KEY=<server-only-email-api-key>`
   - `EMAIL_FROM=QgritAI <notifications@<verified-domain>>`
   - `CONTACT_NOTIFICATION_TO=<internal-lead-recipient>`
   - `CAREERS_NOTIFICATION_TO=info@qgritai.com`
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY=<cloudflare-turnstile-site-key>`
   - `TURNSTILE_SECRET_KEY=<server-only-cloudflare-turnstile-secret>`
   - `CAREERS_UPLOAD_SIGNING_SECRET=<random-value-of-at-least-32-characters>`
   - `CRON_SECRET=<random-value-of-at-least-16-characters>`

5. Configure the Supabase URL and key for Preview only when previews should use a non-production Supabase environment. Never connect untrusted preview code to production customer data.

The service-role key is used only by protected background workers. It must remain server-only and must never use a `NEXT_PUBLIC_` prefix. Verify the sending domain with the email provider before enabling delivery. The repository defaults both Vercel Cron jobs to once daily so launch previews can run on the Hobby plan. A production service-level objective requires Vercel Pro schedules or an approved external scheduler that calls the same protected endpoints more frequently.

## 3. Verify before traffic

- Confirm `/api/health` returns HTTP 200 with `status: "ok"` and the canonical site URL, Supabase, and notification checks set to `true`. The document-scanner check may remain `false` while private document upload is outside the public launch scope.
- Confirm `/robots.txt` references the production sitemap and disallows private, administrative, authentication, and API paths.
- Confirm `/sitemap.xml` contains only the public homepage, contact, readiness, and ROI routes under the canonical production origin.
- Submit one Careers application and verify the internal email, reply-to address, attached resume, applicant confirmation, CAPTCHA, and temporary resume deletion. Follow [`CAREERS_SETUP.md`](CAREERS_SETUP.md).
- Trigger `/api/cron/notifications` with the configured bearer secret and verify both internal lead alerts and client proposal notices, including retry and idempotency behavior.
- If private document upload is intentionally enabled later, configure `DOCUMENT_SCANNER_URL` and `DOCUMENT_SCANNER_SECRET`, then validate clean and standard EICAR files in a non-production environment before accepting client documents. Never use live malware for verification.
- Sign up, confirm email if enabled, sign out, sign in with password, and sign in with a magic link.
- Create two organizations with separate test users and verify neither can read or change the other's data.
- Create and edit an engagement, action, decision, readiness assessment, ROI scenario, and support request.
- Check Vercel function logs and Supabase Auth/Postgres logs for unexpected errors.
- Configure the custom domain only after these checks pass, then update both `NEXT_PUBLIC_SITE_URL` and the Supabase Site URL.

## Rollback

Promote the last known-good Vercel deployment for application rollback. Database migrations must be forward-fixed with a new reviewed migration; do not rewrite or delete an applied production migration.

## December 2026 preview release gate

Project: `qgritai`, team: `qgrit-ai`, production: `https://qgritai.com`. PR #10 was already merged; repairs use a new feature branch and draft PR. Do not follow historical setup/deployment steps above against production without explicit owner approval.

The authorized public values are now saved for both Preview and Production:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-CDCPTVT2ZG`
- `NEXT_PUBLIC_BOOKING_URL=https://cal.com/viswanth-reddy-qjpzr1/30min`

These are build-time values. Build the repair branch preview after saving them; never use the dashboard's production redeploy action without approval. Other variables are out of scope. Verify the exact deployed commit and all GitHub checks.

For local browser acceptance, build with those two public variables, run `pnpm --filter @qgritai/web exec playwright install chromium`, then `pnpm test:e2e`. To test an accessible preview, set `E2E_BASE_URL` to its HTTPS URL. Tests check booking, pricing, mobile overflow/navigation and fresh/rejected/accepted consent including reload; analytics requests are intercepted. Protected previews require an authenticated browser review or explicitly approved test access, not disabling protection.

Preview public Supabase variables currently apply to all environments. Do not run synthetic backend writes against this preview until a separate test project is confirmed. Careers and notification secrets are Production-only, so a complete live careers/email test is not part of preview acceptance. Document this limitation.

After preview acceptance, present the repair PR, commit, tests, URL and limitations and wait for production release approval. No merge or production deployment is implicit in this runbook.
