
import { UnauthorizedError, ForbiddenError } from "../http/errors.js";
import { verifyToken } from "../auth/jwt.js";

export function authRequired(req, _res, next) {
  const header = req.header("authorization");
  if (!header || !header.toLowerCase().startsWith("bearer ")) throw new UnauthorizedError();

  const token = header.slice(7);
  const payload = verifyToken(token);
  if (!req.context) req.context = { requestId: req.header("x-request-id") ?? "unknown" };
  req.context.user = { id: Number(payload.sub), role: payload.role };
  next();
}

export function requireRole(role) {
  return (req, _res, next) => {
    const r = req.context?.user?.role;
    if (!r) throw new UnauthorizedError();
    if (r !== role) throw new ForbiddenError();
    next();
  };
}
