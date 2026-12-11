import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deliverContactNotification, deliverNotifications } from "./notification-delivery";
import { createAdminClient } from "./supabase/admin";
import type { Notification } from "./notifications";

vi.mock("./supabase/admin", () => ({ createAdminClient: vi.fn() }));
const env = { SUPABASE_SERVICE_ROLE_KEY: "service-role-test-key-long", RESEND_API_KEY: "resend-test-key", EMAIL_FROM: "notifications@example.test", CONTACT_NOTIFICATION_TO: "info@example.test", CRON_SECRET: "test-cron-secret-long" };
const notification = { id: "notification-1", recipient_email: null, audience: "internal" as const, template: "lead_created" as const, attempts: 1, payload: { lead_id: "lead-1", source: "contact", company: "Test" } };

function mockClient(rows: Notification[] = [notification]) {
  const select = vi.fn().mockResolvedValue({ data: rows, error: null });
  const claim = { eq: vi.fn(), in: vi.fn(), contains: vi.fn(), select };
  claim.eq.mockReturnValue(claim);
  claim.in.mockReturnValue(claim);
  claim.contains.mockReturnValue(claim);
  const record = vi.fn().mockResolvedValue({ error: null });
  const update = vi.fn((value: { status: string }) => value.status === "processing" ? claim : { eq: record });
  const client = { from: vi.fn(() => ({ update })) };
  vi.mocked(createAdminClient).mockReturnValue(client as unknown as ReturnType<typeof createAdminClient>);
  return { client: client as unknown as ReturnType<typeof createAdminClient>, update, claim, record, select };
}

beforeEach(() => {
  Object.entries(env).forEach(([key, value]) => vi.stubEnv(key, value));
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "provider-1" }))));
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.clearAllMocks(); });

describe("immediate contact notifications", () => {
  it("claims only the new internal contact and records provider acceptance", async () => {
    const { claim, update } = mockClient();
    await deliverContactNotification("lead-1");
    expect(claim.eq.mock.calls).toEqual([["status", "pending"], ["attempts", 0]]);
    expect(claim.in).toHaveBeenCalledWith("template", ["lead_created", "contact_received"]);
    expect(claim.contains).toHaveBeenCalledWith("payload", { lead_id: "lead-1", source: "contact" });
    expect(fetch).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
      headers: expect.objectContaining({ "Idempotency-Key": "qgritai/notification-1" }),
      body: expect.stringContaining('"to":["info@example.test"]'),
    }));
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "sent", provider_message_id: "provider-1" }));
  });
  it("does not send when cron already claimed the notification", async () => {
    mockClient([]);
    await deliverContactNotification("lead-1");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("sends independent internal and visitor emails with distinct idempotency keys", async () => {
    const confirmation: Notification = { ...notification, id: "confirmation-1", audience: "client", template: "contact_received", recipient_email: "visitor@example.test" };
    mockClient([notification, confirmation]);
    vi.mocked(fetch).mockImplementation(async () => new Response(JSON.stringify({ id: "provider-message" })));
    await deliverContactNotification("lead-1");
    const requests = vi.mocked(fetch).mock.calls.map(([, options]) => ({
      body: JSON.parse(String(options?.body)), headers: options?.headers,
    }));
    expect(requests).toHaveLength(2);
    expect(requests[0].body.to).toEqual(["info@example.test"]);
    expect(requests[1].body).toMatchObject({ to: ["visitor@example.test"], reply_to: "info@example.test", subject: "Thank you for contacting QGritAI" });
    expect(requests[1].headers).toMatchObject({ "Idempotency-Key": "qgritai/confirmation-1" });
  });
  it("still sends confirmation if the internal notification fails", async () => {
    const confirmation: Notification = { ...notification, id: "confirmation-1", audience: "client", template: "contact_received", recipient_email: "visitor@example.test" };
    const { client, update } = mockClient();
    vi.mocked(fetch).mockResolvedValueOnce(new Response("Unavailable", { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "confirmation-provider-id" })));
    expect(await deliverNotifications(client, env, [notification, confirmation])).toBe(1);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "failed" }));
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "sent", provider_message_id: "confirmation-provider-id" }));
  });
  it("keeps a saved lead successful when configuration or claiming fails", async () => {
    const { select } = mockClient();
    select.mockResolvedValue({ data: null, error: { message: "denied" } });
    await expect(deliverContactNotification("lead-1")).resolves.toBeUndefined();
    vi.stubEnv("RESEND_API_KEY", "");
    await expect(deliverContactNotification("lead-1")).resolves.toBeUndefined();
    expect(fetch).not.toHaveBeenCalled();
  });
  it.each(["rejection", "timeout", "missing id", "status write"])("leaves a retryable row after %s", async failure => {
    const { client, update, record } = mockClient();
    if (failure === "rejection") vi.mocked(fetch).mockResolvedValue(new Response("Rejected", { status: 429 }));
    if (failure === "timeout") vi.mocked(fetch).mockRejectedValue(new Error("secret provider detail"));
    if (failure === "missing id") vi.mocked(fetch).mockResolvedValue(new Response("{}"));
    if (failure === "status write") record.mockResolvedValueOnce({ error: { message: "database unavailable" } });
    expect(await deliverNotifications(client, env, [notification])).toBe(0);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "failed", last_error: "Notification delivery incomplete; retry scheduled.", next_attempt_at: expect.any(String) }));
  });
});
