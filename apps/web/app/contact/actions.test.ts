import { beforeEach, describe, expect, it, vi } from "vitest";
import { submitContact } from "./actions";

const mocks = vi.hoisted(() => ({ rpc: vi.fn(), after: vi.fn(), deliver: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock("next/server", () => ({ after: mocks.after }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ rpc: mocks.rpc }) }));
vi.mock("@/lib/notification-delivery", () => ({ deliverContactNotification: mocks.deliver }));

function contactForm() {
  const form = new FormData();
  Object.entries({ fullName: "Test Contact", workEmail: "test@example.test", company: "Test Company", jobTitle: "QA", message: "Please review our workflow automation needs.", website: "" }).forEach(([key, value]) => form.set(key, value));
  return form;
}

beforeEach(() => { vi.clearAllMocks(); mocks.rpc.mockResolvedValue({ data: "lead-1", error: null }); });
describe("contact notification scheduling", () => {
  it("schedules delivery after persistence without delaying the success redirect", async () => {
    await expect(submitContact(contactForm())).rejects.toThrow("/contact?submitted=true");
    expect(mocks.rpc).toHaveBeenCalledOnce();
    expect(mocks.after).toHaveBeenCalledOnce();
    expect(mocks.deliver).not.toHaveBeenCalled();
    await mocks.after.mock.calls[0][0]();
    expect(mocks.deliver).toHaveBeenCalledWith("lead-1");
  });
  it("does not schedule delivery when persistence fails", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "unavailable" } });
    await expect(submitContact(contactForm())).rejects.toThrow("/contact?error=");
    expect(mocks.after).not.toHaveBeenCalled();
  });
  it("does not save or notify for invalid input or a filled honeypot", async () => {
    const form = contactForm();
    form.set("website", "https://spam.example");
    await expect(submitContact(form)).rejects.toThrow("/contact?error=");
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(mocks.after).not.toHaveBeenCalled();
  });
});
