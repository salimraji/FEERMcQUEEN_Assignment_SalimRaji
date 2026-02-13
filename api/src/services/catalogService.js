import { db } from "../db/knex.js";

export class CatalogServiceImpl{
  constructor(categories, products) {
    this.categories = categories;
    this.products = products;
  }

  async listCategories(){
    const rows = await this.categories.list(db);
    return rows.map(r => ({ id: r.id, name: r.name, createdAt: r.created_at.toISOString() }));
  }

  async listProducts(input){
    const { rows, total } = await this.products.list(db, input);
    const data = rows.map(r => ({
      id: r.id,
      categoryId: r.category_id,
      categoryName: (r).category_name ?? "",
      name: r.name,
      description: r.description,
      price: Number(r.price),
      stock: r.stock,
      createdAt: r.created_at.toISOString(),
      updatedAt: r.updated_at.toISOString()
    }));
    const hasNext = input.page * input.limit < total;
    return { data, meta: { page: input.page, limit: input.limit, total, hasNext } };
  }

  async getProduct(id){
    const row = await this.products.getById(db, id);
    if (!row) throw new (await import("../http/errors.js")).NotFoundError("Product not found");
    return {
      id: row.id,
      categoryId: row.category_id,
      categoryName: (row).category_name ?? "",
      name: row.name,
      description: row.description,
      price: Number(row.price),
      stock: row.stock,
      createdAt: row.created_at.toISOString(),
      updatedAt: row.updated_at.toISOString()
    };
  }
}
