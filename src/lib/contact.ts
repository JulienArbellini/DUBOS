import { z } from "zod";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

type RateEntry = {
  count: number;
  resetAt: number;
};

const globalRateStore = globalThis as typeof globalThis & {
  __contactRateStore?: Map<string, RateEntry>;
};

const rateStore = globalRateStore.__contactRateStore ?? new Map<string, RateEntry>();
globalRateStore.__contactRateStore = rateStore;

export const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(5000),
  website: z.string().trim().max(0).optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function validateContactPayload(payload: unknown) {
  return contactSchema.safeParse(payload);
}

export function checkContactRateLimit(ip: string) {
  const now = Date.now();
  const current = rateStore.get(ip);

  if (!current || current.resetAt < now) {
    const next: RateEntry = {
      count: 1,
      resetAt: now + WINDOW_MS,
    };
    rateStore.set(ip, next);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  }

  current.count += 1;
  rateStore.set(ip, current);

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetContactRateLimitForTests() {
  rateStore.clear();
}
