import { db } from "./knex.js";

export class KnexUnitOfWork {
  async withTransaction(fn) {
    return db.transaction(async (trx) => fn(trx));
  }
}
