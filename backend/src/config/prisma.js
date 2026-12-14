import { PrismaClient } from '@prisma/client';

const createPrismaClient = () => new PrismaClient();

export const prisma =
  process.env.NODE_ENV === 'production'
    ? createPrismaClient()
    : (globalThis.prisma ?? (globalThis.prisma = createPrismaClient()));
