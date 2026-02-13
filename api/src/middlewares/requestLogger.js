
import { logger } from "../logger.js";

export function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const ctx = (req).context;
    logger.info({
      msg: "request",
      service: "api",
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      durationMs,
      requestId: ctx?.requestId,
      userId: ctx?.user?.id,
      role: ctx?.user?.role
    });
  });
  next();
}
