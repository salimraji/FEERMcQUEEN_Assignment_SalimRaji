import { db } from "../db/knex.js";
import { NotFoundError } from "../http/errors.js";

export class CmsServiceImpl{
  constructor(pages, posts) {
    this.pages = pages;
    this.posts = posts;
  }

  async getPage(alias){
    const row = await this.pages.getByAlias(db, alias);
    if (!row) throw new NotFoundError("Page not found");
    return {
      id: row.id,
      alias: row.alias,
      title: row.title,
      content: row.content,
      createdAt: row.created_at.toISOString(),
      updatedAt: row.updated_at.toISOString()
    };
  }

  async listPosts(input){
    const { rows, total } = await this.posts.list(db, input);
    const data = rows.map(r => ({
      id: r.id,
      alias: r.alias,
      title: r.title,
      content: r.content,
      createdAt: r.created_at.toISOString(),
      updatedAt: r.updated_at.toISOString()
    }));
    const hasNext = input.page * input.limit < total;
    return { data, meta: { page: input.page, limit: input.limit, total, hasNext } };
  }

  async getPost(alias){
    const row = await this.posts.getByAlias(db, alias);
    if (!row) throw new NotFoundError("Post not found");
    return {
      id: row.id,
      alias: row.alias,
      title: row.title,
      content: row.content,
      createdAt: row.created_at.toISOString(),
      updatedAt: row.updated_at.toISOString()
    };
  }
}
