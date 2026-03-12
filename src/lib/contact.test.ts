import { beforeEach, describe, expect, it } from "vitest";
import {
  checkContactRateLimit,
  resetContactRateLimitForTests,
  validateContactPayload,
} from "@/lib/contact";

describe("contact validation", () => {
  it("accepts a valid payload", () => {
    const result = validateContactPayload({
      firstName: "Antoine",
      lastName: "Dubos",
      email: "antoine@example.com",
      message: "Bonjour, j'aimerais un devis pour un arrangement jazz.",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid payload", () => {
    const result = validateContactPayload({
      firstName: "",
      lastName: "Dubos",
      email: "not-an-email",
      message: "court",
      website: "spam",
    });

    expect(result.success).toBe(false);
  });
});

describe("contact rate limit", () => {
  beforeEach(() => {
    resetContactRateLimitForTests();
  });

  it("blocks after five requests from same IP", () => {
    const ip = "203.0.113.10";

    for (let index = 0; index < 5; index += 1) {
      expect(checkContactRateLimit(ip).allowed).toBe(true);
    }

    const blocked = checkContactRateLimit(ip);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
