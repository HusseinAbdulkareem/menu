import { ApiError } from "../../utils/ApiError";
import { productsRepository } from "../products/products.repository";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { optionGroupsRepository, optionValuesRepository } from "./productOptions.repository";
import type {
  CreateOptionGroupInput,
  CreateOptionValueInput,
  UpdateOptionGroupInput,
  UpdateOptionValueInput,
} from "./productOptions.schemas";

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
  const group = await optionGroupsRepository.findByIdWithProduct(groupId);
  if (!group || group.product.restaurantId !== restaurantId) {
    throw ApiError.notFound("Option group not found");
  }
  return group;
}

async function resolveOwnedValue(valueId: string, restaurantId: string) {
  const value = await optionValuesRepository.findByIdWithGroup(valueId);
  if (!value || value.group.product.restaurantId !== restaurantId) {
    throw ApiError.notFound("Option value not found");
  }
  return value;
}

export const optionGroupsService = {
  getAll: async (userId: string, productId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);
    return optionGroupsRepository.findAllByProduct(productId);
  },

  create: async (userId: string, productId: string, data: CreateOptionGroupInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);
    return optionGroupsRepository.create({ ...data, productId });
  },

  update: async (userId: string, groupId: string, data: UpdateOptionGroupInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return optionGroupsRepository.update(groupId, data);
  },

  delete: async (userId: string, groupId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    await optionGroupsRepository.delete(groupId);
  },
};

export const optionValuesService = {
  getAll: async (userId: string, groupId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return optionValuesRepository.findAllByGroup(groupId);
  },

  create: async (userId: string, groupId: string, data: CreateOptionValueInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedGroup(groupId, restaurant.id);
    return optionValuesRepository.create({ ...data, groupId });
  },

  update: async (userId: string, valueId: string, data: UpdateOptionValueInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedValue(valueId, restaurant.id);
    return optionValuesRepository.update(valueId, data);
  },

  delete: async (userId: string, valueId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedValue(valueId, restaurant.id);
    await optionValuesRepository.delete(valueId);
  },
};
