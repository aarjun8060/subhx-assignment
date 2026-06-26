import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  prefix: "subhx:auth",
});

export const authRateLimiter = async (req, res, next) => {
  const ip =
    req.ip || req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "127.0.0.1";

  const { success } = await ratelimit.limit(ip);

  if (!success) {
    return res.status(429).json({
      success: false,
      message: "Too many requests from this IP, please try again after a minute.",
    });
  }

  next();
};
