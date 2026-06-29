import { ApiError } from "../../utils/ApiError";
import { categoriesRepository } from "../categories/categories.repository";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { productsRepository } from "./products.repository";
import type { CreateProductInput, UpdateProductInput } from "./products.schemas";

interface ProductFilters {
  search?: string;
  categoryId?: string;
  featured?: boolean;
  available?: boolean;
}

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

async function verifyCategoryOwnership(categoryId: string, restaurantId: string) {
  const category = await categoriesRepository.findById(categoryId);
  if (!category || category.restaurantId !== restaurantId) {
    throw ApiError.badRequest("Category does not belong to your restaurant");
  }
}

export const productsService = {
  getAll: async (userId: string, filters: ProductFilters) => {
    const restaurant = await resolveRestaurant(userId);
    return productsRepository.findAllByRestaurant(restaurant.id, filters);
  },

  getOne: async (userId: string, productId: string) => {
    const restaurant = await resolveRestaurant(userId);
    return resolveOwnedProduct(productId, restaurant.id);
  },

  create: async (userId: string, data: CreateProductInput) => {
    const restaurant = await resolveRestaurant(userId);

    if (data.categoryId) {
      await verifyCategoryOwnership(data.categoryId, restaurant.id);
    }

    return productsRepository.create({ ...data, restaurantId: restaurant.id });
  },

  update: async (userId: string, productId: string, data: UpdateProductInput) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);

    if (data.categoryId !== undefined && data.categoryId !== null) {
      await verifyCategoryOwnership(data.categoryId, restaurant.id);
    }

    return productsRepository.update(productId, data);
  },

  delete: async (userId: string, productId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedProduct(productId, restaurant.id);
    await productsRepository.delete(productId);
  },
};
