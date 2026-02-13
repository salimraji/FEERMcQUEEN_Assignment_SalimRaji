export class UserRepositoryKnex{
  table = "users";

  async findByEmail(db, email){
    return (db)(this.table).where({ email }).first();
  }

  async findById(db, id){
    return (db)(this.table).where({ id }).first();
  }

  async create(db, input){
    const [id] = await (db)(this.table).insert(input);
    const row = await this.findById(db, Number(id));
    return row;
  }
}
