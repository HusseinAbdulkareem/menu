import type { SelectionType } from "@prisma/client";
import { prisma } from "../../database";

type OptionGroupCreateData = {
  productId: string;
  nameAr: string;
  nameEn: string;
  selectionType?: SelectionType;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
};

type OptionGroupUpdateData = {
  nameAr?: string;
  nameEn?: string;
  selectionType?: SelectionType;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
};

type OptionValueCreateData = {
  groupId: string;
  nameAr: string;
  nameEn: string;
  priceAdjustment?: number;
  sortOrder?: number;
  isAvailable?: boolean;
};

type OptionValueUpdateData = {
  nameAr?: string;
  nameEn?: string;
  priceAdjustment?: number;
  sortOrder?: number;
  isAvailable?: boolean;
};

const valuesOrderBy = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }];

export const optionGroupsRepository = {
  findAllByProduct: (productId: string) =>
    prisma.productOptionGroup.findMany({
      where: { productId },
      include: { values: { orderBy: valuesOrderBy } },
      orderBy: valuesOrderBy,
    }),

  findById: (id: string) =>
    prisma.productOptionGroup.findUnique({ where: { id } }),

  findByIdWithProduct: (id: string) =>
    prisma.productOptionGroup.findUnique({ where: { id }, include: { product: true } }),

  create: (data: OptionGroupCreateData) =>
    prisma.productOptionGroup.create({ data }),

  update: (id: string, data: OptionGroupUpdateData) =>
    prisma.productOptionGroup.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.productOptionGroup.delete({ where: { id } }),
};

export const optionValuesRepository = {
  findAllByGroup: (groupId: string) =>
    prisma.productOptionValue.findMany({
      where: { groupId },
      orderBy: valuesOrderBy,
    }),

  findById: (id: string) =>
    prisma.productOptionValue.findUnique({ where: { id } }),

  findByIdWithGroup: (id: string) =>
    prisma.productOptionValue.findUnique({
      where: { id },
      include: { group: { include: { product: true } } },
    }),

  create: (data: OptionValueCreateData) =>
    prisma.productOptionValue.create({ data }),

  update: (id: string, data: OptionValueUpdateData) =>
    prisma.productOptionValue.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.productOptionValue.delete({ where: { id } }),
};
