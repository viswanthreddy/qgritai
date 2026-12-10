# Security and quality requirements

No secrets or environment files in source, logs or documentation. Supabase service-role credentials remain server-only. Customer data requires tenant checks on the server and Row Level Security. Production migrations require explicit owner approval and forward-only recovery planning.

Validate public input, enforce upload type/size restrictions, preserve CAPTCHA and signed upload authorization, protect cron routes, and avoid logging personal information. Use a nonproduction environment for tests that create users, leads, applications, emails or documents.

Analytics may load only after acceptance. Browser regression tests observe tag requests before consent, after rejection and after acceptance, including reload persistence. Synthetic analytics requests are intercepted during automated tests.

Quality gates are frozen install, typecheck, lint, unit tests, build, full dependency audit, desktop/mobile browser tests, Supabase migration reset in disposable CI, 39 pgTAP policy assertions and database lint. An unavailable check must be recorded as unverified, never passed. Do not weaken CI or suppress advisories to obtain a green result.

These are requirements and current test scope, not certification that every possible application vulnerability has been excluded. New tenant features need cross-tenant denial and privilege escalation tests; private document workflows require scanner validation before enablement.
