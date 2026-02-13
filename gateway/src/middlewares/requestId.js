import { nanoid } from "nanoid";

export function requestIdMiddleware(req, res, next) {
  const incoming = req.header("x-request-id");
  const requestId = incoming && incoming.trim().length > 0 ? incoming : nanoid();
  req.requestId = requestId;
  res.setHeader("x-request-id", requestId);
  next();
}
