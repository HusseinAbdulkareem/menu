import type { Prisma, TableRequestStatus, TableRequestType } from "@prisma/client";
import { prisma } from "../../database";

const tableRequestInclude = {
  table: { select: { id: true, name: true, qrCode: true } },
} satisfies Prisma.TableRequestInclude;

export type TableRequestWithTable = Prisma.TableRequestGetPayload<{
  include: typeof tableRequestInclude;
}>;

type TableRequestCreateData = {
  restaurantId: string;
  tableId: string;
  type: TableRequestType;
};

type ListFilters = {
  status?: TableRequestStatus;
  limit: number;
};

type UpdateStatusData = {
  status: TableRequestStatus;
  completedAt: Date | null;
};

export const tableRequestsRepository = {
  create: (data: TableRequestCreateData) =>
    prisma.tableRequest.create({ data, include: tableRequestInclude }),

  findAllByRestaurant: (restaurantId: string, filters: ListFilters) =>
    prisma.tableRequest.findMany({
      where: {
        restaurantId,
        ...(filters.status ? { status: filters.status } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: filters.limit,
      include: tableRequestInclude,
    }),

  findById: (id: string) =>
    prisma.tableRequest.findUnique({ where: { id }, include: tableRequestInclude }),

  updateStatus: (id: string, data: UpdateStatusData) =>
    prisma.tableRequest.update({ where: { id }, data, include: tableRequestInclude }),
};
