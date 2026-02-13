import { Redis } from "ioredis";
import { config } from "./config.js";
import { logger } from "./logger.js";

export const redis = new Redis(config.redisUrl, {
  maxRetriesPerRequest: 3
});

redis.on("connect", () => logger.info({ msg: "redis connected", service: "gateway" }));
redis.on("error", (err) => logger.error({ msg: "redis error", err, service: "gateway" }));
