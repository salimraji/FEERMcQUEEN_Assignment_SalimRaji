
import { getContext } from "../http/context.js";

export class OrdersController {
  constructor(orders) {
    this.orders = orders;
  }

  checkout = async (req, res) => {
    const ctx = getContext(req);
    const out = await this.orders.checkout(ctx.user.id);
    res.status(201).json(out);
  };

  list = async (req, res) => {
    const ctx = getContext(req);
    const page = Number((req.query).page);
    const limit = Number((req.query).limit);
    const out = await this.orders.listOrders(ctx.user.id, { page, limit });
    res.json(out);
  };

  details = async (req, res) => {
    const ctx = getContext(req);
    const id = Number((req.params).id);
    const out = await this.orders.orderDetails(ctx.user.id, id);
    res.json(out);
  };

  pay = async (req, res) => {
    const ctx = getContext(req);
    const id = Number((req.params).id);
    const out = await this.orders.pay(ctx.user.id, id);
    res.json(out);
  };
}
