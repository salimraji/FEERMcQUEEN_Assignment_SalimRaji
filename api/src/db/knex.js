import knex from "knex";
import knexfile from "../knexfile.js";

const env = (process.env.NODE_ENV ?? "development");
const cfg = (knexfile)[env];

export const db = knex(cfg);
