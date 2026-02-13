import { createApp } from "./app.js";
import { config } from "./config.js";
import { logger } from "./logger.js";
import { db } from "./db/knex.js";
import { redis } from "./cache/redis.js";

const app = createApp();

const server = app.listen(config.port, () => {
  logger.info({ msg: "api listening", port: config.port, service: "api" });
});

async function shutdown(signal) {
  logger.info({ msg: "shutdown", signal, service: "api" });
  server.close(async () => {
    try { await db.destroy(); } catch (err) { logger.error({ msg: "Error during DB shutdown", err, service: "api" }); }
    try { await redis.quit(); } catch (err) { logger.error({ msg: "Error during Redis shutdown", err, service: "api" }); }
    process.exit(0);
  });
}


process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));


process.on('uncaughtException', (err) => {
  logger.error({ msg: 'Uncaught Exception', err, service: 'api' });
  setTimeout(() => {
    process.exit(1);
  }, 1000);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error({ msg: 'Unhandled Rejection', reason, promise, service: 'api' });
});
