import { ApiError } from "../../utils/ApiError";
import { productsRepository } from "../products/products.repository";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { extraGroupsRepository, extrasRepository } from "./productExtras.repository";
import type {
  CreateExtraGroupInput,
  CreateExtraInput,
  UpdateExtraGroupInput,
  UpdateExtraInput,
} from "./productExtras.schemas";

async function resolveRestaurant(userId: string) {
  const restaurant = await restaurantsRepository.findByUserId(userId);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

async function resolveOwnedProduct(productId: string, restaurantId: string) {
  const product = await productsRepository.findById(productId);
  if (!product || product.restaurantId !== restaurantId) {
    throw ApiError.notFound("Product not found");
  }
  return product;
}

async function resolveOwnedGroup(groupId: string, restaurantId: string) {
  const group = await extraGroupsRepository.findByIdWithProduct(groupId);
  if (!group || group.product.restaurantId !== restaurantId) {
    throw ApiError.notFound("Extra group not found");
  }
  return group;
}

async function resolveOwnedExtra(extraId: string, restaurantId: string) {
  const extra = await extrasRepository.findByIdWithGroup(extraId);
  if (!extra || extra.group.product.restaurantId !== restaurantId) {
    throw ApiError.notFound("Extra not found");
  }
  return extra;
}

export const extraGroupsService = {
  getAll: async (userId: string, productId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);
    return extraGroupsRepository.findAllByProduct(productId);
  },

  create: async (userId: string, productId: string, data: CreateExtraGroupInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);
    return extraGroupsRepository.create({ ...data, productId });
  },

  update: async (userId: string, groupId: string, data: UpdateExtraGroupInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return extraGroupsRepository.update(groupId, data);
  },

  delete: async (userId: string, groupId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    await extraGroupsRepository.delete(groupId);
  },
};

export const extrasService = {
  getAll: async (userId: string, groupId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return extrasRepository.findAllByGroup(groupId);
  },

  create: async (userId: string, groupId: string, data: CreateExtraInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return extrasRepository.create({ ...data, groupId });
  },

  update: async (userId: string, extraId: string, data: UpdateExtraInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedExtra(extraId, restaurant.id);
    return extrasRepository.update(extraId, data);
  },

  delete: async (userId: string, extraId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedExtra(extraId, restaurant.id);
    await extrasRepository.delete(extraId);
  },
};
