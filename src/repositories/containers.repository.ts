// import { PrismaClient } from "@prisma/client";
// const prisma = new PrismaClient();

// export const ContainersRepository = {
//   findAll: async () =>
//     prisma.container.findMany({ include: { zone: true } }),

//   create: async (data: {
//     number: string;
//     type: string;
//     status: string;
//     zoneId?: number | null;
//   }) => prisma.container.create({ data }),
// };
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const ContainersRepository = {
  findAll: async () =>
    prisma.container.findMany({
      include: { zone: true },
    }),

  findById: async (id: number) =>
    prisma.container.findUnique({
      where: { id },
      include: { zone: true },
    }),

  create: async (data: {
    number: string;
    type: string;
    status: string;
    zoneId?: number | null;
  }) =>
    prisma.container.create({
      data,
    }),

  update: async (id: number, data: any) =>
    prisma.container.update({
      where: { id },
      data,
    }),
};
