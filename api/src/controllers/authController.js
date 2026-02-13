
import { getContext } from "../http/context.js";

export class AuthController {
  constructor(auth) {
    this.auth = auth;
  }

  register = async (req, res) => {
    const out = await this.auth.register(req.body);
    res.json(out);
  };

  login = async (req, res) => {
    const out = await this.auth.login(req.body);
    res.json(out);
  };

  me = async (req, res) => {
    const ctx = getContext(req);
    const out = await this.auth.me(ctx.user.id);
    res.json(out);
  };
}
