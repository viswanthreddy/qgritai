# Prioritized backlog

| ID | Priority | Work | Acceptance / status |
| --- | --- | --- | --- |
| WEB-001 | P0 | Repair vulnerabilities inherited from PR #10 | Patched lockfile, frozen install, full dependency audit and all application/database CI gates pass. Passed at application commit b6f9a5b; see CURRENT_STATUS.md for evidence. |
| WEB-002 | P0 | Configure Vercel public variables | Completed 11 December: GA ID and booking URL added for Production and Preview; no other variables changed. |
| WEB-003 | P0 | Preview acceptance | Verify deployed repair commit, booking URL, ₹2.5L + GST / $5,000, consent before/after rejection and acceptance, desktop/mobile. Live preview reviewed; automated network assertions passed locally and in CI. Backend/provider end-to-end scope remains open under WEB-006. |
| WEB-004 | P0 | Approved release | Explicit owner approval, then merge and production verification. Blocked pending approval; never infer approval from this backlog. |
| WEB-005 | P1 | Marketing quality review | Keyboard, contrast, responsive layout, metadata, forms, links and performance; evidence-backed content. |
| WEB-006 | P1 | Lead funnel validation | Isolated preview backend, consent-compliant events and verified lead/notification routing. Preview currently shares public Supabase variable scope; avoid synthetic writes to live data. |
| APP-001 | P1 | Auth and RLS readiness | Positive and negative role/tenant tests, production Auth SMTP and isolated end-to-end environment before client enablement. |
| APP-002 | P2 | Client workspace | Verify existing persisted features before adding engagement/action/decision/support/value functionality. |
| AI-001 | P2 | Readiness assistance | Privacy, evaluation, human review and cost controls; owner prioritization required. |
| AI-002 | P3 | Tenant knowledge search | Scoped retrieval, citations and injection defenses; owner prioritization required. |
| SAAS-001 | P3 | Billing and entitlements | Validate demand and approve provider before implementation. |
