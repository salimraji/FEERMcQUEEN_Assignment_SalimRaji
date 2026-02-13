import jwt from "jsonwebtoken";
import { config } from "../config.js";

export function signToken(payload) {
  const options = { expiresIn: config.jwt.expiresIn };
  return jwt.sign(payload, config.jwt.secret, options);
}

export function verifyToken(token) {
  return jwt.verify(token, config.jwt.secret);
}
