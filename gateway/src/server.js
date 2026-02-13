import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { config } from "./config.js";
import { router } from "./routes.js";
import { requestIdMiddleware } from "./middlewares/requestId.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import { logger } from "./logger.js";
import { redis } from "./redis.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: config.corsOrigin === "*" ? true : config.corsOrigin }));
app.use(express.json({ limit: config.requestBodyLimit }));

app.use(requestIdMiddleware);
app.use(requestLogger);

app.use(rateLimit({
  windowMs: config.rateLimit.windowMs,
  limit: config.rateLimit.max,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));


app.use("/auth/login", rateLimit({
  windowMs: config.loginRateLimit.windowMs,
  limit: config.loginRateLimit.max,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.use(router);

const server = app.listen(config.port, () => {
  logger.info({ msg: "gateway listening", port: config.port, service: "gateway" });
});

function shutdown(signal) {
  logger.info({ msg: "shutdown", signal, service: "gateway" });
  server.close(() => {
    redis.quit().catch(() => undefined);
    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
