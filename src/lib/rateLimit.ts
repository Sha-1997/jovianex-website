import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export const ratelimit = new Ratelimit({
  redis,

  // Allow 5 requests
  // within 1 minute
  limiter: Ratelimit.slidingWindow(5, "1 m"),

  analytics: true,
});
