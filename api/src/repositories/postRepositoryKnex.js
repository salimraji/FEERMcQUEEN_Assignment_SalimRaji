import { ConflictError, NotFoundError } from "../http/errors.js";

export class PostRepositoryKnex {
  table = "posts";

  async list(db, input) {
    const offset = (input.page - 1) * input.limit;
    const totalRow = await db(this.table).count({ total: "*" });
    const total = Number(totalRow[0].total);

    const rows = await db(this.table)
      .select("*")
      .orderBy("created_at", "desc")
      .limit(input.limit)
      .offset(offset);

    return { rows, total };
  }

  async getByAlias(db, alias) {
    return db(this.table).where({ alias }).first();
  }

  async create(db, input) {
    try {
      const now = db.fn.now();
      const [id] = await db(this.table).insert({ ...input, created_at: now, updated_at: now });
      const row = await db(this.table).where({ id: Number(id) }).first();
      return row;
    } catch (e) {
      if (String(e?.code) === "ER_DUP_ENTRY") throw new ConflictError("Alias already exists");
      throw e;
    }
  }

  async update(db, id, patch) {
    try {
      const updated = await db(this.table).where({ id }).update({ ...patch, updated_at: db.fn.now() });
      if (!updated) throw new NotFoundError("Post not found");
    } catch (e) {
      if (String(e?.code) === "ER_DUP_ENTRY") throw new ConflictError("Alias already exists");
      throw e;
    }
  }
}
