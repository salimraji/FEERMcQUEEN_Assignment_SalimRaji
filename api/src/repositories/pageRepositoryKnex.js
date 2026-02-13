import { ConflictError, NotFoundError } from "../http/errors.js";

export class PageRepositoryKnex{
  table = "pages";

  async getByAlias(db, alias){
    return (db)(this.table).where({ alias }).first();
  }

  async create(db, input){
    try {
      const now = (db).fn.now();
      const [id] = await (db)(this.table).insert({ ...input, created_at: now, updated_at: now });
      const row = await (db)(this.table).where({ id: Number(id) }).first();
      return row;
    } catch (e) {
      if (String(e?.code) === "ER_DUP_ENTRY") throw new ConflictError("Alias already exists");
      throw e;
    }
  }

  async update(db, id, patch){
    try {
      const updated = await (db)(this.table).where({ id }).update({ ...patch, updated_at: (db).fn.now() });
      if (!updated) throw new NotFoundError("Page not found");
    } catch (e) {
      if (String(e?.code) === "ER_DUP_ENTRY") throw new ConflictError("Alias already exists");
      throw e;
    }
  }
}
