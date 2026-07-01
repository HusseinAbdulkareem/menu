import { prisma } from "../../database";

type ExtraGroupCreateData = {
  productId: string;
  nameAr: string;
  nameEn: string;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
};

type ExtraGroupUpdateData = {
  nameAr?: string;
  nameEn?: string;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
};

type ExtraCreateData = {
  groupId: string;
  nameAr: string;
  nameEn: string;
  price?: number;
  sortOrder?: number;
  isAvailable?: boolean;
};

type ExtraUpdateData = {
  nameAr?: string;
  nameEn?: string;
  price?: number;
  sortOrder?: number;
  isAvailable?: boolean;
};

const extrasOrderBy = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }];

export const extraGroupsRepository = {
  findAllByProduct: (productId: string) =>
    prisma.productExtraGroup.findMany({
      where: { productId },
      include: { extras: { orderBy: extrasOrderBy } },
      orderBy: extrasOrderBy,
    }),

  findById: (id: string) =>
    prisma.productExtraGroup.findUnique({ where: { id } }),

  findByIdWithProduct: (id: string) =>
    prisma.productExtraGroup.findUnique({ where: { id }, include: { product: true } }),

  create: (data: ExtraGroupCreateData) =>
    prisma.productExtraGroup.create({ data }),

  update: (id: string, data: ExtraGroupUpdateData) =>
    prisma.productExtraGroup.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.productExtraGroup.delete({ where: { id } }),
};

export const extrasRepository = {
  findAllByGroup: (groupId: string) =>
    prisma.productExtra.findMany({
      where: { groupId },
      orderBy: extrasOrderBy,
    }),

  findById: (id: string) =>
    prisma.productExtra.findUnique({ where: { id } }),

  findByIdWithGroup: (id: string) =>
    prisma.productExtra.findUnique({
      where: { id },
      include: { group: { include: { product: true } } },
    }),

  create: (data: ExtraCreateData) =>
    prisma.productExtra.create({ data }),

  update: (id: string, data: ExtraUpdateData) =>
    prisma.productExtra.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.productExtra.delete({ where: { id } }),
};
