# Prioritized backlog

| ID | Priority | Work | Acceptance / status |
| --- | --- | --- | --- |
| WEB-001 | P0 | Repair vulnerabilities inherited from PR #10 | Patched lockfile, frozen install, full dependency audit and all application/database CI gates pass. Passed at application commit b6f9a5b; see CURRENT_STATUS.md for evidence. |
| WEB-002 | P0 | Configure Vercel public variables | Completed 11 December: GA ID and booking URL added for Production and Preview; no other variables changed. |
| WEB-003 | P0 | Preview acceptance | Verify deployed repair commit, booking URL, ₹2.5L + GST / $5,000, consent before/after rejection and acceptance, desktop/mobile. Live preview reviewed; automated network assertions passed locally and in CI. Backend/provider end-to-end scope remains open under WEB-006. |
| WEB-004 | P0 | Approved release | Explicit owner approval, then merge and production verification. Completed through owner-approved PR #11 and PR #12 releases; see CURRENT_STATUS.md. Future releases still require explicit approval. |
| WEB-007 | P1 | Theme and logo | Released in PR #13 on 21 December 2026. Desktop and mobile theme checks passed in production. |
| WEB-005 | P1 | Marketing quality review | Keyboard, contrast, responsive layout, metadata, forms, links and performance; evidence-backed content. |
| WEB-006 | P1 | Lead funnel validation | Isolated preview backend, consent-compliant events and verified lead/notification routing. Preview currently shares public Supabase variable scope; avoid synthetic writes to live data. |
| APP-001 | P1 | Auth and RLS readiness | Positive and negative role/tenant tests, production Auth SMTP and isolated end-to-end environment before client enablement. |
| APP-002 | P2 | Client workspace | Verify existing persisted features before adding engagement/action/decision/support/value functionality. |
| AI-001 | P2 | Readiness assistance | Privacy, evaluation, human review and cost controls; owner prioritization required. |
| AI-002 | P3 | Tenant knowledge search | Scoped retrieval, citations and injection defenses; owner prioritization required. |
| SAAS-001 | P3 | Billing and entitlements | Validate demand and approve provider before implementation. |

## Production incident priority

- OPS-004 (P1, complete 11 December 2026): PR #12 merged at approved head 0b30850, production merge 9c89c5b deployed, confirmation migration applied and recorded. One controlled submission verified both independent emails in INBOX at 11:20:06 IST (1.19s internal / 1.90s confirmation), with correct thank-you copy and reply-to. All release checks passed. See CURRENT_STATUS.md for exact evidence.

- OPS-001 (P0, recovered 11 December 2026): Resumed Supabase with owner authorization; diagnosed invalid worker API key; owner corrected key and redeployed. Authorized retry sent all 14 queued notifications and all 14 reached the internal inbox, including the controlled test. Original failed submission during the pause was not individually identified; see CURRENT_STATUS.md.
- OPS-002 (P1): Replace configuration-only health confidence with a safe backend reachability/readiness signal; immediate internal and visitor acknowledgements are now verified under OPS-003/004.
- OPS-003 (P0, complete): Owner-approved PR #11 released at merge 778b417. Production test sent automatically in 0.800385 seconds and reached info@qgritai.com INBOX at 10:34:24 IST on 11 December 2026, without manual cron. 37 unit tests, 45 database assertions, six browser tests and release checks passed before merge. Daily cron remains retry fallback.
