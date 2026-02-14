
import { getContext } from "../http/context.js";
import { CartItemNotFoundError, ProductNotFoundError } from "../http/errors.js";

export class CartController {
  constructor(cart) {
    this.cart = cart;
  }

  getCart = async (req, res) => {
    const ctx = getContext(req);
    const out = await this.cart.getCart(ctx.user.id);
    res.json(out);
  };

  addItem = async (req, res) => {
    const ctx = getContext(req);
    await this.cart.addItem(ctx.user.id, req.body);
    res.status(201).json({ ok: true });
  };

  updateItem = async (req, res) => {
    const ctx = getContext(req);
    const itemId = Number((req.params).itemId);
    await this.cart.updateItem(ctx.user.id, itemId, req.body);
    res.json({ ok: true });
  };

  deleteItem = async (req, res) => {
    const ctx = getContext(req);
    const itemId = Number((req.params).itemId);
    await this.cart.deleteItem(ctx.user.id, itemId);
    res.status(204).send();
  };
}
