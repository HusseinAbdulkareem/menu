import type { Table } from "@prisma/client";
import { env } from "../../config/env";
import { ApiError } from "../../utils/ApiError";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { tablesRepository } from "./tables.repository";
import type { CreateTableInput, UpdateTableInput } from "./tables.schemas";

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function buildUniqueQrCode(name: string): Promise<string> {
  const base = toSlug(name) || "table";
  for (let attempt = 0; attempt < 5; attempt++) {
    const suffix = Math.random().toString(16).slice(2, 8);
    const qrCode = `${base}-${suffix}`;
    const existing = await tablesRepository.findByQrCode(qrCode);
    if (!existing) return qrCode;
  }
  // Fallback: timestamp-based suffix (collision-proof)
  return `${base}-${Date.now().toString(16)}`;
}

function withMeta(table: Table, restaurantSlug: string) {
  return {
    ...table,
    slug: toSlug(table.name) || "table",
    menuUrl: `${env.CLIENT_URL}/menu/${restaurantSlug}?table=${table.qrCode}`,
  };
}

async function resolveRestaurant(userId: string) {
  const restaurant = await restaurantsRepository.findByUserId(userId);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

async function resolveOwnedTable(tableId: string, restaurantId: string) {
  const table = await tablesRepository.findById(tableId);
  if (!table || table.restaurantId !== restaurantId) {
    throw ApiError.notFound("Table not found");
  }
  return table;
}

export const tablesService = {
  getAll: async (userId: string) => {
    const restaurant = await resolveRestaurant(userId);
    const tables = await tablesRepository.findAllByRestaurant(restaurant.id);
    return tables.map((t) => withMeta(t, restaurant.slug));
  },

  getOne: async (userId: string, tableId: string) => {
    const restaurant = await resolveRestaurant(userId);
    const table = await resolveOwnedTable(tableId, restaurant.id);
    return withMeta(table, restaurant.slug);
  },

  create: async (userId: string, data: CreateTableInput) => {
    const restaurant = await resolveRestaurant(userId);
    const qrCode = await buildUniqueQrCode(data.name);

    const table = await tablesRepository.create({
      restaurantId: restaurant.id,
      name: data.name,
      qrCode,
      capacity: data.capacity,
    });

    return withMeta(table, restaurant.slug);
  },

  update: async (userId: string, tableId: string, data: UpdateTableInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedTable(tableId, restaurant.id);

    const table = await tablesRepository.update(tableId, data);
    return withMeta(table, restaurant.slug);
  },

  delete: async (userId: string, tableId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedTable(tableId, restaurant.id);
    await tablesRepository.delete(tableId);
  },

  recordScan: async (tableId: string) => {
    const table = await tablesRepository.findById(tableId);
    if (!table) throw ApiError.notFound("Table not found");
    return tablesRepository.incrementScanCount(tableId);
  },
};
