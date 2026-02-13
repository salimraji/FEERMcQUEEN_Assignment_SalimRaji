import { db } from "../db/knex.js";
import { NotFoundError } from "../http/errors.js";

export class CartServiceImpl{
  constructor(cart, products) {
    this.cart = cart;
    this.products = products;
  }

  async getCart(userId){
    const items = await this.cart.listItems(db, userId);
    const mapped = items.map(i => {
      const unitPrice = Number(i.unit_price);
      const lineTotal = unitPrice * i.quantity;
      return {
        id: i.id,
        productId: i.product_id,
        productName: i.product_name,
        unitPrice,
        quantity: i.quantity,
        lineTotal
      };
    });
    const total = mapped.reduce((sum, it) => sum + it.lineTotal, 0);
    return { items: mapped, total };
  }

  async addItem(userId, input){
    const product = await this.products.getById(db, input.productId);
    if (!product) throw new NotFoundError("Product not found");
    await this.cart.addItem(db, { user_id: userId, product_id: input.productId, quantity: input.quantity });
  }

  async updateItem(userId, itemId, input){
    await this.cart.updateItem(db, itemId, userId, { quantity: input.quantity });
  }

  async deleteItem(userId, itemId){
    await this.cart.deleteItem(db, itemId, userId);
  }
}
