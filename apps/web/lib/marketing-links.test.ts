import { describe, expect, it } from "vitest";
import { analyticsIds, resolveBookingUrl } from "./marketing-links";

describe("resolveBookingUrl", () => {
  it("falls back to the contact page when nothing is set", () => {
    expect(resolveBookingUrl(undefined)).toBe("/contact");
  });
  it("keeps an https booking page", () => {
    expect(resolveBookingUrl("https://cal.com/qgritai/30min")).toBe("https://cal.com/qgritai/30min");
  });
  it("rejects anything that is not https", () => {
    expect(resolveBookingUrl("javascript:alert(1)")).toBe("/contact");
    expect(resolveBookingUrl("http://cal.com/x")).toBe("/contact");
    expect(resolveBookingUrl("not a url")).toBe("/contact");
  });
});

describe("analyticsIds", () => {
  it("accepts well-formed ids only", () => {
    expect(analyticsIds({ ga: "G-ABC123XYZ", linkedin: "1234567" })).toEqual({ ga: "G-ABC123XYZ", linkedin: "1234567" });
    expect(analyticsIds({ ga: "UA-1", linkedin: "abc" })).toEqual({ ga: undefined, linkedin: undefined });
    expect(analyticsIds({})).toEqual({ ga: undefined, linkedin: undefined });
  });
});
