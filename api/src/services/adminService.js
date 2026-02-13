import { db } from "../db/knex.js";
import { CachePatterns } from "../cache/cacheInvalidation.js";

export class AdminServiceImpl{
  constructor(categories, products, pages, posts) {
    this.categories = categories;
    this.products = products;
    this.pages = pages;
    this.posts = posts;
  }

  async createCategory(input) {
    const row = await this.categories.create(db, { name: input.name });
    return { id: row.id, name: row.name, invalidate: [CachePatterns.categoriesAll] };
  }

  async createProduct(input) {
    const row = await this.products.create(db, { category_id: input.categoryId, name: input.name, description: input.description, price: input.price, stock: input.stock });
    return { id: row.id, invalidate: [CachePatterns.productsAll, CachePatterns.productById] };
  }

  async updateProduct(id, patch) {
    const mapped = {};
    if (patch.categoryId !== undefined) mapped.category_id = patch.categoryId;
    if (patch.name !== undefined) mapped.name = patch.name;
    if (patch.description !== undefined) mapped.description = patch.description;
    if (patch.price !== undefined) mapped.price = patch.price;
    if (patch.stock !== undefined) mapped.stock = patch.stock;

    await this.products.update(db, id, mapped);
    return { invalidate: [CachePatterns.productsAll, CachePatterns.productById] };
  }

  async createPage(input) {
    const row = await this.pages.create(db, input);
    return { id: row.id, invalidate: [CachePatterns.pageByAlias] };
  }

  async updatePage(id, patch) {
    await this.pages.update(db, id, patch);
    return { invalidate: [CachePatterns.pageByAlias] };
  }

  async createPost(input) {
    const row = await this.posts.create(db, input);
    return { id: row.id, invalidate: [CachePatterns.postsAll, CachePatterns.postByAlias] };
  }

  async updatePost(id, patch) {
    await this.posts.update(db, id, patch);
    return { invalidate: [CachePatterns.postsAll, CachePatterns.postByAlias] };
  }
}
