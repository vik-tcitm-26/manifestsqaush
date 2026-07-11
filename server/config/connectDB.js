import pkg from "pg";
const { Pool } = pkg;

import ENV from "../config/env.js";


const pool = new Pool({
  user: ENV.PG_USER,
  host: ENV.PG_HOST,
  database: ENV.PG_DATABASE,
  password: ENV.PG_PASSWORD,
  port: Number(ENV.PG_PORT),
});

pool.on("error", (err) => {
  console.error("Unexpected PG Error", err);
});

export default {
  query: (text, params) => pool.query(text, params),
  pool,
}