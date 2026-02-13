import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
  development: {
    client: "mysql2",
    connection: {
      host: process.env.DB_HOST ?? "127.0.0.1",
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER ?? "root",
      password: process.env.DB_PASSWORD ?? "root",
      database: process.env.DB_NAME ?? "appdb"
    },
    migrations: { directory: path.resolve(__dirname, './migrations'), extension: "js" },
    seeds: { directory: path.resolve(__dirname, './seeds'), extension: "js" },
    pool: { min: 2, max: 10 }
  },
  production: {
    client: "mysql2",
    connection: {
      host: process.env.DB_HOST ?? "mysql",
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER ?? "root",
      password: process.env.DB_PASSWORD ?? "root",
      database: process.env.DB_NAME ?? "appdb"
    },
    migrations: { directory: path.resolve(__dirname, './migrations'), extension: "js" },
    seeds: { directory: path.resolve(__dirname, './seeds'), extension: "js" },
    pool: { min: 2, max: 10 }
  }
};

export default config;
