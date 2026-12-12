import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: "localhost",
  user: "root",
  password: "jainish12345",
  port: 3306,
  database: "users_db",
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

export { prisma };