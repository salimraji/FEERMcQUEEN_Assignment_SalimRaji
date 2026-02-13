import dotenv from "dotenv";

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 3000),
  apiBaseUrl: process.env.API_BASE_URL ?? "http://localhost:4000",
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  logLevel: process.env.LOG_LEVEL ?? "info",
  requestBodyLimit: process.env.REQUEST_BODY_LIMIT ?? "1mb",
  corsOrigin: process.env.CORS_ORIGIN ?? "*",
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000),
    max: Number(process.env.RATE_LIMIT_MAX ?? 200)
  },
  loginRateLimit: {
    windowMs: Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MS ?? 60_000),
    max: Number(process.env.LOGIN_RATE_LIMIT_MAX ?? 10)
  }
};
