import { NotFoundError } from "../http/errors.js";

export class OrderRepositoryKnex {
  orders = "orders";
  orderItems = "order_items";

  async list(db, input) {
    const offset = (input.page - 1) * input.limit;

    const totalRow = await db(this.orders).where({ user_id: input.userId }).count({ total: "*" });
    const total = Number(totalRow[0].total);

    const rows = await db(this.orders)
      .where({ user_id: input.userId })
      .select("*")
      .orderBy("created_at", "desc")
      .limit(input.limit)
      .offset(offset);

    return { rows, total };
  }

  async getById(db, input) {
    return db(this.orders).where({ id: input.orderId, user_id: input.userId }).first();
  }

  async getItems(db, orderId) {
    return db(this.orderItems)
      .leftJoin("products", "order_items.product_id", "products.id")
      .where("order_items.order_id", orderId)
      .select("order_items.*", { product_name: "products.name" });
  }

  async createOrder(db, input) {
    const [id] = await db(this.orders).insert({ ...input, created_at: db.fn.now() });
    return Number(id);
  }

  async addOrderItems(db, items) {
    if (!items.length) return;
    await db(this.orderItems).insert(items);
  }

  async markPaid(db, input) {
    const updated = await db(this.orders)
      .where({ id: input.orderId, user_id: input.userId, status: "pending" })
      .update({ status: "paid" });

    if (!updated) {
      const exists = await db(this.orders).where({ id: input.orderId, user_id: input.userId }).first();
      if (!exists) throw new NotFoundError("Order not found");
    }
  }
}
