import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { UnauthorizedError } from "../http/errors.js";

export function signToken(payload) {
  const options = { expiresIn: config.jwt.expiresIn };
  return jwt.sign(payload, config.jwt.secret, options);
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (e) {
    throw new UnauthorizedError("Invalid or expired token");
  }
}
