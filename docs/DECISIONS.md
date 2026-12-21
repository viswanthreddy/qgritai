# Decision register

| ID | Decision | Basis / consequence |
| --- | --- | --- |
| D01 | GitHub is canonical; reconcile handover documentation without replacing source. | Owner request, 11 December 2026. |
| D02 | Retain Next.js App Router, React, TypeScript, pnpm, Supabase and Vercel. | Current implementation; no redesign required for remediation. |
| D03 | Repair on `codex/pr10-release-repair`, based on `194c797`. | PR #10 is already merged; a new draft PR is needed for review. |
| D04 | Keep Next.js on major 15, aligned with eslint-config-next 15.5.29. | Registry and audit show compatible fixes, including November advisories. |
| D05 | Raise Zod to 4.6.7 and refresh vulnerable transitive dependencies. | Audit findings; regenerate lockfile using pnpm 9.15.0. |
| D06 | Upgrade Vitest to 4.1.12 and CI to Node 22. | Vitest 3 has no patched release for current advisories; Node 22 matches local runtime and Supabase guidance. |
| D07 | Audit the entire dependency graph in CI. | Development tooling also contained high/critical findings; no advisory suppression. |
| D08 | Add browser regression tests for consent, booking, pricing and mobile navigation. | Preserve PR #10 behavior through security upgrades; intercept test analytics to avoid recording synthetic events. |
| D09 | Configure only GA and booking public variables in Preview and Production. | Authorized values in handover; no production redeploy. |
| D10 | No merge, production release, production migration or destructive action without explicit approval. | Owner requirement. |
| D11 | Dispatch new contact notifications in Next.js `after()` after successful persistence, using the existing outbox and a conditional pending-to-processing update scoped to the returned lead ID. | Immediate provider submission without delaying the visitor redirect; cron retains daily retry responsibility. No schema change. Shared delivery uses a bounded provider timeout and stable idempotency key. Recipient remains internal; no visitor acknowledgement added. |
| D12 | Add a separate contact acknowledgement outbox record, with static thank-you copy and monitored reply-to. | Owner request after PR #11 release. Atomic enqueue preserves both delivery paths; independent notification IDs isolate retries. Ten-minute per-address cooldown bounds duplicate confirmations; existing leads/readiness remain unchanged. Deploy compatible application before applying the additive-template migration; see CONTACT_CONFIRMATIONS.md. |

Bounded overrides preserve the relevant package major and apply only below the patched range. Root package.json and workspace configuration remain aligned. Revisit overrides when upstream parents consistently resolve patched versions.

## Website appearance · 21 December 2026

Follow the device color scheme until a visitor chooses a theme. Restore only valid light or dark choices from local storage before first paint. Keep the switch outside the collapsible menu. The header and footer share one accessible vector wordmark based on the supplied Q symbol and GRITAI lettering.
