import { ConflictError } from "../http/errors.js";

export class CategoryRepositoryKnex{
  table = "categories";

  async list(db){
    return (db)(this.table).select("*").orderBy("name", "asc");
  }

  async create(db, input){
    const existing = await (db)(this.table).where({ name: input.name }).first();
    if (existing) {
      throw new ConflictError("Category with this name already exists");
    }
    const [id] = await (db)(this.table).insert(input);
    const row = await (db)(this.table).where({ id: Number(id) }).first();
    return row;
  }
}
