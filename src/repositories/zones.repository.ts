import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const ZonesRepository = {
  findAll: async () => prisma.zone.findMany({ include: { containers: true } }),

  create: async (data: { name: string; capacity: number; type: string }) =>
    prisma.zone.create({ data }),

  findById: async (id: number) =>
    prisma.zone.findUnique({ where: { id } }),

  updateLoad: async (id: number, load: number) =>
    prisma.zone.update({
      where: { id },
      data: { current_load: load }
    }),
};
