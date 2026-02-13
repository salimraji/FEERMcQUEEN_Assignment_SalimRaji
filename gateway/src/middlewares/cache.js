import { redis } from "../redis.js";
import { logger } from "../logger.js";

const CACHE_PREFIX = "cache:";

export function buildCacheKey(req) {
  const raw = req.originalUrl;
  return `${CACHE_PREFIX}${raw}`;
}

export function cacheMiddleware(ttlSeconds) {
  return async (req, res, next) => {
    if (req.method !== "GET") return next();
    if (req.header("authorization")) return next();

    const key = buildCacheKey(req);
    try {
      const cached = await redis.get(key);
      if (cached) {
        res.setHeader("x-cache", "HIT");
        res.type("application/json").status(200).send(cached);
        return;
      }

      const originalSend = res.send.bind(res);
      res.send = (body) => {
        const status = res.statusCode;
        if (status >= 200 && status < 300) {
          const payload = typeof body === "string" ? body : JSON.stringify(body);
          redis.setex(key, ttlSeconds, payload).catch((err) => {
            logger.error({ msg: "cache set error", err, key, service: "gateway" });
          });
          res.setHeader("x-cache", "MISS");
        }
        return originalSend(body);
      };

      next();
    } catch (err) {
      logger.error({ msg: "cache middleware error", err, service: "gateway" });
      next();
    }
  };
}

export async function invalidateByPatterns(patterns) {
  const normalized = patterns
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => (p.startsWith(CACHE_PREFIX) ? p : `${CACHE_PREFIX}${p}`));

  for (const pattern of normalized) {
    let cursor = "0";
    do {
      const [nextCursor, keys] = await redis.scan(cursor, "MATCH", pattern, "COUNT", "200");
      cursor = nextCursor;
      if (keys.length > 0) await redis.del(...keys);
    } while (cursor !== "0");
  }
}
