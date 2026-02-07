import { PrismaClient } from '../../generated/prisma/client'
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
// Define a singleton to prevent multiple instances of Prisma Client in development

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prismaClientSingleton = () => {
    return new PrismaClient({ adapter });
};

declare global {
    var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const prisma = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;