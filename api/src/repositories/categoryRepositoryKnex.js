export class CategoryRepositoryKnex{
  table = "categories";

  async list(db){
    return (db)(this.table).select("*").orderBy("name", "asc");
  }

  async create(db, input){
    const [id] = await (db)(this.table).insert(input);
    const row = await (db)(this.table).where({ id: Number(id) }).first();
    return row;
  }
}
