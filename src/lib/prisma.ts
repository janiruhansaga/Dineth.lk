import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = global as unknown as { prisma_v5: PrismaClient };

export const prisma =
  globalForPrisma.prisma_v5 ||
  new PrismaClient({
    adapter: new PrismaLibSql({
      url: (process.env.DATABASE_URL && process.env.DATABASE_URL !== "undefined") 
           ? process.env.DATABASE_URL 
           : "file:dev.db",
      authToken: (process.env.DATABASE_AUTH_TOKEN && process.env.DATABASE_AUTH_TOKEN !== "undefined")
           ? process.env.DATABASE_AUTH_TOKEN
           : undefined,
    }),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma_v5 = prisma;
