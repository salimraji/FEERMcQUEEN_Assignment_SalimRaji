import { NotFoundError } from "../http/errors.js";

export class CartRepositoryKnex{
  table = "cart_items";

  async listItems(db, userId){
    return (db)(this.table)
      .leftJoin("products", "cart_items.product_id", "products.id")
      .where("cart_items.user_id", userId)
      .select(
        "cart_items.id",
        "cart_items.product_id",
        "cart_items.quantity",
        { product_name: "products.name" },
        { unit_price: "products.price" }
      );
  }

  async addItem(db, input){
    const existing = await (db)(this.table)
      .where({ user_id: input.user_id, product_id: input.product_id })
      .first();

    if (existing) {
      await (db)(this.table)
        .where({ id: existing.id })
        .update({ quantity: (db).raw("quantity + ?", [input.quantity]) });

      const row = await (db)(this.table).where({ id: existing.id }).first();
      return row;
    }

    const [id] = await (db)(this.table).insert(input);
    const row = await (db)(this.table).where({ id: Number(id) }).first();
    return row;
  }

  async updateItem(db, id, userId, patch){
    const updated = await (db)(this.table).where({ id, user_id: userId }).update(patch);
    if (!updated) throw new NotFoundError("Cart item not found");
  }

  async deleteItem(db, id, userId){
    const deleted = await (db)(this.table).where({ id, user_id: userId }).del();
    if (!deleted) throw new NotFoundError("Cart item not found");
  }

  async clearCart(db, userId){
    await (db)(this.table).where({ user_id: userId }).del();
  }
}
