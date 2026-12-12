import { Client } from "pg";

export const pgClient = new Client({
  host: "localhost",
  user: "postgres",
  password: "jainish12345", 
  database: "user",
  port: 5432,
});

pgClient.connect();