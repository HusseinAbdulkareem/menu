import { prisma } from "../../database";

type TableCreateData = {
  restaurantId: string;
  name: string;
  qrCode: string;
  capacity?: number;
};

type TableUpdateData = {
  name?: string;
  capacity?: number;
  isActive?: boolean;
};

export const tablesRepository = {
  findAllByRestaurant: (restaurantId: string) =>
    prisma.table.findMany({
      where: { restaurantId },
      orderBy: { createdAt: "desc" },
    }),

  findById: (id: string) =>
    prisma.table.findUnique({ where: { id } }),

  findByQrCode: (qrCode: string) =>
    prisma.table.findUnique({ where: { qrCode }, select: { id: true } }),

  // Scans/table requests carry a bare tableCode (the table's qrCode) that a
  // customer's QR scan resolves to — this scopes that lookup to the claimed
  // restaurant so a code from one restaurant can't be replayed against another.
  findByQrCodeForRestaurant: (qrCode: string, restaurantId: string) =>
    prisma.table.findFirst({ where: { qrCode, restaurantId } }),

  create: (data: TableCreateData) =>
    prisma.table.create({ data }),

  update: (id: string, data: TableUpdateData) =>
    prisma.table.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.table.delete({ where: { id } }),

  incrementScanCount: (id: string) =>
    prisma.table.update({
      where: { id },
      data: { scanCount: { increment: 1 } },
      select: { scanCount: true },
    }),
};
