import { db } from "../db/knex.js";
import { ConflictError, NotFoundError } from "../http/errors.js";

export class OrderServiceImpl {
  constructor(uow, cartRepo, productRepo, orderRepo) {
    this.uow = uow;
    this.cartRepo = cartRepo;
    this.productRepo = productRepo;
    this.orderRepo = orderRepo;
  }

  async checkout(userId) {
    return this.uow.withTransaction(async (trx) => {
      const cartItems = await this.cartRepo.listItems(trx, userId);
      if (cartItems.length === 0) throw new ConflictError("Cart is empty");

      const items = cartItems.map((ci) => ({
        product_id: ci.product_id,
        quantity: ci.quantity,
        unit_price: Number(ci.unit_price),
      }));

      const totalAmount = items.reduce((sum, it) => sum + it.unit_price * it.quantity, 0);

      for (const it of items) {
        await this.productRepo.decrementStock(trx, it.product_id, it.quantity);
      }

      const orderId = await this.orderRepo.createOrder(trx, {
        user_id: userId,
        status: "pending",
        total_amount: totalAmount,
      });

      await this.orderRepo.addOrderItems(
        trx,
        items.map((it) => ({
          order_id: orderId,
          product_id: it.product_id,
          quantity: it.quantity,
          unit_price: it.unit_price,
        }))
      );

      await this.cartRepo.clearCart(trx, userId);

      const order = await this.orderRepo.getById(trx, { userId, orderId });
      const orderItems = await this.orderRepo.getItems(trx, orderId);

      return {
        id: orderId,
        status: "pending",
        totalAmount,
        createdAt: order.created_at.toISOString(),
        items: orderItems.map((oi) => ({
          id: oi.id,
          productId: oi.product_id,
          productName: oi.product_name,
          quantity: oi.quantity,
          unitPrice: Number(oi.unit_price),
          lineTotal: Number(oi.unit_price) * oi.quantity,
        })),
      };
    });
  }

  async listOrders(userId, input) {
    const { rows, total } = await this.orderRepo.list(db, { userId, ...input });
    const data = rows.map((r) => ({
      id: r.id,
      status: r.status,
      totalAmount: Number(r.total_amount),
      createdAt: r.created_at.toISOString(),
    }));
    const hasNext = input.page * input.limit < total;
    return { data, meta: { page: input.page, limit: input.limit, total, hasNext } };
  }

  async orderDetails(userId, orderId) {
    const order = await this.orderRepo.getById(db, { userId, orderId });
    if (!order) throw new NotFoundError("Order not found");
    const items = await this.orderRepo.getItems(db, orderId);
    return {
      id: order.id,
      status: order.status,
      totalAmount: Number(order.total_amount),
      createdAt: order.created_at.toISOString(),
      items: items.map((oi) => ({
        id: oi.id,
        productId: oi.product_id,
        productName: oi.product_name,
        quantity: oi.quantity,
        unitPrice: Number(oi.unit_price),
        lineTotal: Number(oi.unit_price) * oi.quantity,
      })),
    };
  }

  async pay(userId, orderId) {
    return this.uow.withTransaction(async (trx) => {
      const order = await this.orderRepo.getById(trx, { userId, orderId });
      if (!order) throw new NotFoundError("Order not found");

      if (order.status === "paid") {
        const items = await this.orderRepo.getItems(trx, orderId);
        return {
          id: order.id,
          status: order.status,
          totalAmount: Number(order.total_amount),
          createdAt: order.created_at.toISOString(),
          items: items.map((oi) => ({
            id: oi.id,
            productId: oi.product_id,
            productName: oi.product_name,
            quantity: oi.quantity,
            unitPrice: Number(oi.unit_price),
            lineTotal: Number(oi.unit_price) * oi.quantity,
          })),
        };
      }

      await this.orderRepo.markPaid(trx, { userId, orderId });

      const updated = await this.orderRepo.getById(trx, { userId, orderId });
      const items = await this.orderRepo.getItems(trx, orderId);

      return {
        id: updated.id,
        status: updated.status,
        totalAmount: Number(updated.total_amount),
        createdAt: updated.created_at.toISOString(),
        items: items.map((oi) => ({
          id: oi.id,
          productId: oi.product_id,
          productName: oi.product_name,
          quantity: oi.quantity,
          unitPrice: Number(oi.unit_price),
          lineTotal: Number(oi.unit_price) * oi.quantity,
        })),
      };
    });
  }
}
