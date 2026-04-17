import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";

const dbUrl = process.env.DATABASE_URL;
if (dbUrl === undefined || dbUrl === "") {
  throw new Error("DATABASE_URL est requis dans .env");
}
const url: string = dbUrl;

const adapter = new PrismaMariaDb(url);
export const prisma = new PrismaClient({ adapter });
