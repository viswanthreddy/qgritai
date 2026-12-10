# Development status — 11 December 2026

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
