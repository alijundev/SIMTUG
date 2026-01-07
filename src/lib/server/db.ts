import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

function createPrismaClient() {
    const adapter = new PrismaMariaDb({
        host: process.env.DATABASE_HOST || 'localhost',
        user: process.env.DATABASE_USER || 'simtug',
        password: process.env.DATABASE_PASSWORD || 'simtug123',
        database: process.env.DATABASE_NAME || 'simtug',
        port: parseInt(process.env.DATABASE_PORT || '3306'),
        connectionLimit: 5
    });
    return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
