import bcrypt from "bcrypt";
import { db } from "../db/knex.js";
import { config } from "../config.js";
import { ConflictError, UnauthorizedError } from "../http/errors.js";
import { signToken } from "../auth/jwt.js";

export class AuthServiceImpl{
  constructor(users) {
    this.users = users;
  }

  async register(input) {
    const existing = await this.users.findByEmail(db, input.email);
    if (existing) throw new ConflictError("Email already registered");

    const hash = await bcrypt.hash(input.password, config.bcryptRounds);
    const user = await this.users.create(db, { email: input.email, password_hash: hash, role: "customer" });
    const token = signToken({ sub: user.id.toString(), role: user.role });
    return { token };
  }

  async login(input) {
    const user = await this.users.findByEmail(db, input.email);
    if (!user) throw new UnauthorizedError("Invalid credentials");

    const ok = await bcrypt.compare(input.password, user.password_hash);
    if (!ok) throw new UnauthorizedError("Invalid credentials");

    const token = signToken({ sub: user.id.toString(), role: user.role });
    return { token };
  }

  async me(userId){
    const user = await this.users.findById(db, userId);
    if (!user) throw new UnauthorizedError("User not found");
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.created_at.toISOString()
    };
  }
}
