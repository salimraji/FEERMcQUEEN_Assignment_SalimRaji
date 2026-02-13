
import { AppError } from "../http/errors.js";
import { logger } from "../logger.js";

export function errorHandler(err, req, res, _next) {
  const requestId = (req).context?.requestId;

  if (err instanceof AppError) {
    const payload = {
      error: {
        code: err.code,
        message: err.message,
        requestId,
        details: err.code === "VALIDATION_ERROR" ? err.details : undefined
      }
    };
    return res.status(err.status).json(payload);
  }

  logger.error({
    msg: "unhandled error",
    service: "api",
    requestId,
    errorMessage: err.message, 
    errorStack: err.stack,    
    err: err});

  const payload = {
    error: {
      code: "INTERNAL_ERROR",
      message: "Internal server error",
      requestId
    }
  };
  return res.status(500).json(payload);
}
