import type { TableRequestStatus } from "@prisma/client";
import { ApiError } from "../../utils/ApiError";
import { emitToRestaurant } from "../../realtime/socket";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { tablesRepository } from "../tables/tables.repository";
import { tableRequestsRepository, type TableRequestWithTable } from "./tableRequests.repository";
import type { CreateTableRequestInput } from "./tableRequests.schemas";

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 100;

interface ListFilters {
  status?: TableRequestStatus;
  limit?: number;
}

function serialize(request: TableRequestWithTable) {
  return {
    id: request.id,
    restaurantId: request.restaurantId,
    tableId: request.tableId,
    tableCode: request.table.qrCode,
    type: request.type,
    status: request.status,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
    completedAt: request.completedAt,
  };
}

async function resolveRestaurant(userId: string) {
  const restaurant = await restaurantsRepository.findByUserId(userId);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

async function resolveOwnedRequest(requestId: string, restaurantId: string) {
  const request = await tableRequestsRepository.findById(requestId);
  if (!request || request.restaurantId !== restaurantId) {
    throw ApiError.notFound("Table request not found");
  }
  return request;
}

export const tableRequestsService = {
  createPublic: async (input: CreateTableRequestInput) => {
    const restaurant = await restaurantsRepository.findBySlug(input.restaurantSlug);
    if (!restaurant) throw ApiError.notFound("Restaurant not found");

    const table = await tablesRepository.findByQrCodeForRestaurant(input.tableCode, restaurant.id);
    if (!table) throw ApiError.notFound("Table not found");

    const request = await tableRequestsRepository.create({
      restaurantId: restaurant.id,
      tableId: table.id,
      type: input.type,
    });

    const payload = serialize(request);
    emitToRestaurant(restaurant.id, "table-request:new", payload);

    return payload;
  },

  getAll: async (userId: string, filters: ListFilters) => {
    const restaurant = await resolveRestaurant(userId);
    const limit = Math.min(Math.max(filters.limit ?? DEFAULT_LIMIT, 1), MAX_LIMIT);

    const requests = await tableRequestsRepository.findAllByRestaurant(restaurant.id, {
      status: filters.status,
      limit,
    });

    return requests.map(serialize);
  },

  updateStatus: async (userId: string, requestId: string, status: TableRequestStatus) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedRequest(requestId, restaurant.id);

    // completedAt tracks the transition into/out of "completed" — set on
    // entry, cleared if the request is ever moved back to another status.
    const completedAt = status === "completed" ? new Date() : null;
    const updated = await tableRequestsRepository.updateStatus(requestId, { status, completedAt });

    const payload = serialize(updated);
    emitToRestaurant(restaurant.id, "table-request:update", payload);

    return payload;
  },
};
