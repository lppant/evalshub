import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Initialize Upstash Redis client
// Redis.fromEnv() automatically looks for UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
export const redis = Redis.fromEnv();

// Multi-tier Rate Limiting Configuration
// 1. Minutely: 10 requests per 1 minute
export const minutelyRatelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "1 m"),
    analytics: true,
    prefix: "ratelimit:minutely",
});

// 2. Hourly: 50 requests per 1 hour
export const hourlyRatelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(50, "1 h"),
    analytics: true,
    prefix: "ratelimit:hourly",
});

// 3. Daily: 200 requests per 1 day
export const dailyRatelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(200, "1 d"),
    analytics: true,
    prefix: "ratelimit:daily",
});

/**
 * Checks all rate limits for a given identifier.
 * Returns the first failing result if any limit is exceeded.
 */
export async function checkRateLimits(identifier: string) {
    const [minutely, hourly, daily] = await Promise.all([
        minutelyRatelimit.limit(identifier),
        hourlyRatelimit.limit(identifier),
        dailyRatelimit.limit(identifier),
    ]);

    if (!minutely.success) return minutely;
    if (!hourly.success) return hourly;
    if (!daily.success) return daily;

    return minutely; // All passed
}
