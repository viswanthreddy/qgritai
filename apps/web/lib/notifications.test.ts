import { describe, expect, it } from "vitest";
import { renderNotification } from "./notifications";

describe("renderNotification", () => {
  it("routes new leads to the internal recipient", () => {
    const email = renderNotification({ id: "1", recipient_email: null, audience: "internal", template: "lead_created", attempts: 1, payload: { company: "Northstar", name: "Maya", email: "maya@example.test", source: "contact", lead_id: "lead-1" } }, "ops@qgritai.com");
    expect(email.to).toBe("ops@qgritai.com");
    expect(email.subject).toContain("Northstar");
  });

  it("routes proposal notices to the lead", () => {
    const email = renderNotification({ id: "2", recipient_email: "client@example.test", audience: "client", template: "proposal_sent", attempts: 1, payload: { title: "AI discovery", proposal_id: "proposal-1" } }, "ops@qgritai.com");
    expect(email.to).toBe("client@example.test");
  });
  it("thanks the submitter with static copy and a monitored reply address", () => {
    const email = renderNotification({ id: "3", recipient_email: "visitor@example.test", audience: "client", template: "contact_received", attempts: 1, payload: { name: "Untrusted text", message: "https://untrusted.example" } }, "info@qgritai.com");
    expect(email.to).toBe("visitor@example.test");
    expect(email).toHaveProperty("replyTo", "info@qgritai.com");
    expect(email.subject).toBe("Thank you for contacting QGritAI");
    expect(email.text).toContain("get back to you");
    expect(email.text).not.toContain("Untrusted");
    expect(email.text).not.toContain("untrusted.example");
  });
  it("rejects a confirmation without a recipient", () => {
    expect(() => renderNotification({ id: "3", recipient_email: null, audience: "client", template: "contact_received", attempts: 1, payload: {} }, "info@qgritai.com")).toThrow("missing a recipient");
  });
});
