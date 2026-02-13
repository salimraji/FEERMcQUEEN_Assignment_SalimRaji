import dotenv from "dotenv";
dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  db: {
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "root",
    database: process.env.DB_NAME ?? "appdb"
  },
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  jwt: {
    secret: process.env.JWT_SECRET ?? "supersecret_change_me",
    expiresIn: process.env.JWT_EXPIRES_IN ?? "1h"
  },
  logLevel: process.env.LOG_LEVEL ?? "info",
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS ?? 10),
  requestBodyLimit: process.env.REQUEST_BODY_LIMIT ?? "1mb"
};
