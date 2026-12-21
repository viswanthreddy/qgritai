# Development status — 21 December 2026

## Website appearance — released

Branch `codex/themes-and-wordmark` adds persistent light and dark themes and a shared single-Q wordmark. Owner approved the preview. PR #13 passed application, database and Vercel checks. Approved head `b247ba57947d5f326aa6d0276b42cb5c8793aaa8` merged as `be63825680e57d16edd02d5c12b53f9eaaea3336`. Vercel production deployment `tHANQCudxnayHsX8QVLRegUPAPd3` succeeded. Desktop and mobile Playwright checks on qgritai.com verified the shared logo, system preference, theme switching and retention across navigation and reload. Local lint, typecheck, build, full audit, 41 unit tests and eight browser tests passed.

## Submitter confirmation — released and verified

Owner explicitly approved PR #12 at `0b30850842ee5ddefd935a5e2913bbf61130754e`, production deployment, migration and one controlled test. Matching-head merge produced `9c89c5bcbabc441a2154ead2a8f29d45271d13cf`. All PR checks passed; post-merge [CI run 48723429855](https://github.com/viswanthreddy/qgritai/actions/runs/48723429855) also passed. Validation includes 41 unit tests, 52 database assertions, six desktop/mobile browser tests, lint, typecheck, build and a full dependency audit with no known vulnerabilities.

Vercel production deployment `2ZNXB5Ynz9J7RJjRdG2PcbrZiXhP` is Ready at that merge commit and assigned to qgritai.com. Immutable deployment: https://qgritai-cyt4ke8hw-qgrit-ai.vercel.app/. After production became Ready and the outbox had zero unfinished notifications, the reviewed `20261211060000_contact_confirmation.sql` was applied through the authenticated Supabase SQL Editor in a transaction with its migration-history entry. Verified version/name and confirmation-aware trigger afterward. No historical records were backfilled. A subsequent verification attempt accidentally retained the editor's prior SQL and was rejected at the existing index; that transaction did not commit. The editor was cleared and the read-only migration check succeeded.

Controlled production submission `QGritAI Confirmation Test 9c89c5b` used the owner's info@qgritai.com mailbox as submitter. The form showed Request received. Both outbox rows were created at 05:50:04.770561 UTC on 11 December 2026 and sent on their first attempt without invoking cron:

| Notification | Sent UTC | Elapsed seconds | Outbox ID | Provider ID |
| --- | --- | --- | --- | --- |
| Internal lead alert | 05:50:05.962 | 1.191439 | 7adce615-1ab3-4fe6-bfa7-9f74e418c68f | 01a263a6-ce68-7e93-ac3c-902a02bde57d |
| Submitter confirmation | 05:50:06.675 | 1.904439 | 5353a42f-f342-48cd-96a2-8907901c3dff | 01a263a6-d137-7093-b465-78b29af428b3 |

Hostinger independently confirmed exactly one of each message in INBOX, UIDs 146 and 147, both dated 11:20:06 IST; no matching messages in Junk. Confirmation body matches the approved thank-you copy and Reply-To is info@qgritai.com. The test verifies both notification paths using one owner-controlled mailbox; it does not measure delivery to other mailbox providers. Ten-minute per-address confirmation cooldown and daily retry fallback remain enabled. See CONTACT_CONFIRMATIONS.md for architecture and rollback constraints.

## Approved production release — completed

Owner explicitly approved merging PR #11, including dependency fixes, and a controlled immediate-delivery test. PR head `10952287677aeb255fcb372f444f5a46a6235470` had all checks green and was merged with a matching-head guard. Merge commit: `778b4172df8312e844a1b272fac4627a98035ba0`.

Vercel deployment `6BsVC5ndZnN9Srjpxdh75bS84xUd` is Ready, Production, Current, and assigned to qgritai.com at that merge commit. Immutable deployment: https://qgritai-4k08ksnhq-qgrit-ai.vercel.app/.

One owner-authorized contact test (`QGritAI Immediate Release Test 778b417`) succeeded on qgritai.com. Its notification was created at 05:04:23.539615 UTC and marked sent at 05:04:24.340 UTC, an elapsed 0.800385 seconds, with one attempt. Hostinger independently confirmed exactly one matching message in info@qgritai.com INBOX at 10:34:24 IST, mailbox UID 144; no matching message in Junk. No cron was manually invoked for this test. Immediate internal delivery is verified in production; daily cron remains failure retry fallback.

The sections below retain pre-release and incident history; their earlier approval gates are superseded by the explicit approval and release evidence above.

## Authoritative baseline

- Repository: https://github.com/viswanthreddy/qgritai
- PR #10 is merged, contrary to the handover's stale open status.
- Main baseline: `194c797784f1786cc728b28e7d37530e34f4a436`.
- Repair branch: `codex/pr10-release-repair`.
- Original PR workflow `48614564088`: install, typecheck, lint, 27 unit tests, build and database job passed; production audit failed (3 critical, 6 high, 5 moderate).

## Repair and validation

- Compatible production upgrades: Next.js/eslint-config-next 15.5.29, Zod 4.6.7, sharp 0.35.6, nanoid 3.3.20, source-map-js 1.3.0.
- Development audit remediation includes Vitest 4.1.12 and bounded transitive overrides.
- Browser tests and Node 22 CI added. Final local frozen install, typecheck, lint, all 27 unit tests, production build and all 6 desktop/mobile browser tests passed. Full dependency audit at low threshold reports no known vulnerabilities. Repair commit `b6f9a5bc9f4478033f657be614c507e96e3c6959` passed GitHub workflow [48624601947](https://github.com/viswanthreddy/qgritai/actions/runs/48624601947): validate and database both succeeded. All six browser tests passed in CI.
- Vercel qgrit-ai/qgritai: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-CDCPTVT2ZG` and `NEXT_PUBLIC_BOOKING_URL=https://cal.com/viswanth-reddy-qjpzr1/30min` saved in both Production and Preview. Vercel confirmed success. No production deployment triggered.
- Docker is installed but its daemon is unavailable locally. Repair CI supplied fresh verification: disposable Supabase start/reset, all 39 pgTAP assertions, and database lint passed (no schema errors).
- Other Vercel variables preserved. Preview has public Supabase keys scoped to all environments; notification and careers secrets are Production-only. Do not claim complete preview backend functionality or submit live test data.

## Release gate

No production release authorized. Draft [PR #11](https://github.com/viswanthreddy/qgritai/pull/11) contains the repair. Vercel reported success for deployment `eRMcmGpz2bBX1T17BweS9XvfhYX8` at repair commit `b6f9a5b`.

Preview: https://qgritai-git-codex-pr10-release-repair-qgrit-ai.vercel.app/

Immutable deployment: https://qgritai-a8kr5pezb-qgrit-ai.vercel.app/

Authenticated live-browser review confirmed the exact booking target, both sprint prices, fresh consent banner, rejection persistence on reload, no analytics script before consent or after rejection, and the correct Google tag script after acceptance. Mobile navigation was reviewed at 390 × 844. Network-request consent assertions passed against the production build locally and in CI; direct automated deployed-preview testing is blocked by Vercel SSO protection, which remains enabled. Backend writes, live authentication, careers delivery and email delivery were not exercised.

This evidence identifies the tested application commit. A subsequent documentation-only commit records these results; inspect the latest PR checks before approval. The original local checkout and its unrelated untracked directories were preserved by using a separate worktree.

## Production email incident — 11 December 2026

Owner reported no email after submitting the production contact form. Read-only investigation found:

- Vercel request logs show POST /contact on qgritai.com at 00:15:19 IST, with an outbound POST to nistuhubboaugymersty.supabase.co/rest/v1/rpc/submit_lead. A 303 response alone does not distinguish the form success and error redirects.
- The matching Supabase dashboard project is explicitly paused. Its public endpoint did not resolve during an independent credential-free check. Submission persistence cannot be confirmed while the database is unavailable.
- No New QgritAI lead notification was found in info@qgritai.com inbox or junk since 9 December.
- Contact submissions enqueue internal lead notifications only; no visitor acknowledgement is implemented. Delivery is scheduled daily at 02:00 UTC (07:30 IST), rather than immediately.
- Production /api/health reports ok because it validates configuration syntax only; it does not prove backend connectivity or email delivery.

Recovery verified on 11 December 2026:

- With owner authorization, resumed Supabase and submitted one clearly labelled production contact test. The form showed Request received and persisted the test notification.
- The first authorized dispatch failed before claiming any rows. Vercel returned 500; matching Supabase API Gateway logs returned 401 with `UNAUTHORIZED_INVALID_API_KEY` / `bad_checksum`. The database function existed and service_role had execution permission.
- Owner corrected `SUPABASE_SERVICE_ROLE_KEY` and reported redeploying the existing production code. No repair-branch merge was performed.
- Retried the production notification cron through Vercel. All 14 queued rows reached sent status with one attempt and no last_error; no pending, processing or failed rows remained.
- Independently verified 14 matching messages in info@qgritai.com INBOX, none in Junk, received 09:30:29–09:30:37 IST. The controlled test subject was `New QgritAI lead: QGritAI Email Recovery Test 20261211`, received at 09:30:34 IST (mailbox UID 137).
- Production contact persistence and internal email delivery are recovered. The original failed submission during the pause was not individually identified. Delivery remains scheduled daily at 07:30 IST, with no visitor acknowledgement. This recovery does not constitute approval to merge or release PR #11.

## Immediate contact notification change — pending release

Owner requested immediate internal delivery after each contact submission. The repair branch now schedules the saved lead's notification with Next.js `after()` before redirecting to the existing success page. The targeted conditional claim excludes unrelated leads and already-claimed rows. Shared provider delivery preserves stable idempotency keys, caps provider requests at 10 seconds, and records retryable failure without changing the successful lead submission. Daily cron remains the fallback. No schema migration or new environment variables are required.

Application commit `401394aff7853c5664086ea6ea60c6c1acccd789` passed local typecheck, lint, 37 unit tests, production build and all six desktop/mobile browser tests; full dependency audit found no known vulnerabilities. Initial marketing browser tests used a build without the required public GA/booking configuration; the correctly configured rebuild passed. GitHub [run 48712643895](https://github.com/viswanthreddy/qgritai/actions/runs/48712643895) passed both validate and database jobs, including the six new pgTAP assertions for worker permissions, scoped claims and cron exclusion (45 total database assertions). Local Docker remains unavailable.

Vercel preview deployment `8N77MGfteFVMDJeDZaBbVSsHY5wV` succeeded. Authenticated browser review confirmed the contact form and configured booking link at the branch preview. Preview notification secrets remain Production-only, so no live email was sent from preview; mocked provider tests and isolated database tests supply pre-release delivery coverage. Production immediate-delivery behavior is not yet deployed or verified. Release of PR #11 includes the prior dependency/security remediation as well as immediate email delivery; explicit owner approval is required. After release, verify one controlled production contact submission reaches info@qgritai.com without manually running cron.

Known operational limitation retained from the existing queue: a hard worker termination after claiming can leave a processing row requiring operator recovery. Provider acceptance followed by a status-write failure is retried with the same idempotency key; provider deduplication has a finite retention window, so delivery is not an exactly-once guarantee.
