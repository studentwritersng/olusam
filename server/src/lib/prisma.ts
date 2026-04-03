import { PrismaClient } from "@prisma/client";

// Singleton — reuse the same client across hot reloads in dev
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"],
});

export default prisma;
