import { ConflictError, NotFoundError } from "../http/errors.js";

export class ProductRepositoryKnex {
  table = "products";

  baseQuery(db) {
    return db(this.table)
      .leftJoin("categories", "products.category_id", "categories.id")
      .select("products.*", { category_name: "categories.name" });
  }

  async list(db, input) {
    const offset = (input.page - 1) * input.limit;

    const totalRow = await db(this.table).count({ total: "*" });
    const total = Number(totalRow[0].total);

    const rows = await this.baseQuery(db)
      .orderBy("products.created_at", "desc")
      .limit(input.limit)
      .offset(offset);

    return { rows, total };
  }

  async getById(db, id) {
    const row = await this.baseQuery(db).where("products.id", id).first();
    return row;
  }

  async create(db, input) {
    const existing = await db(this.table).where({ name: input.name }).first();
    if (existing) {
      throw new ConflictError("Product with this name already exists");
    }
    const now = db.fn.now();
    const [id] = await db(this.table).insert({ ...input, created_at: now, updated_at: now });
    const row = await db(this.table).where({ id: Number(id) }).first();
    return row;
  }

  async update(db, id, patch) {
    const updated = await db(this.table).where({ id }).update({ ...patch, updated_at: db.fn.now() });
    if (!updated) throw new NotFoundError("Product not found");
  }

  async decrementStock(db, id, qty) {
    const updated = await db(this.table)
      .where({ id })
      .andWhere("stock", ">=", qty)
      .update({ stock: db.raw("stock - ?", [qty]), updated_at: db.fn.now() });

    if (!updated) throw new ConflictError("Insufficient stock");
  }
}
