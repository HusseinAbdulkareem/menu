import { ApiError } from "../../utils/ApiError";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { categoriesRepository } from "./categories.repository";
import type { CreateCategoryInput, UpdateCategoryInput } from "./categories.schemas";

async function resolveRestaurant(userId: string) {
  const restaurant = await restaurantsRepository.findByUserId(userId);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

async function resolveOwnedCategory(categoryId: string, restaurantId: string) {
  const category = await categoriesRepository.findById(categoryId);
  if (!category || category.restaurantId !== restaurantId) {
    throw ApiError.notFound("Category not found");
  }
  return category;
}

export const categoriesService = {
  getAll: async (userId: string) => {
    const restaurant = await resolveRestaurant(userId);
    return categoriesRepository.findAllByRestaurant(restaurant.id);
  },

  create: async (userId: string, data: CreateCategoryInput) => {
    const restaurant = await resolveRestaurant(userId);

    const duplicate = await categoriesRepository.findDuplicateInRestaurant(
      data.nameAr,
      data.nameEn,
      restaurant.id,
    );
    if (duplicate) throw ApiError.conflict("A category with this Arabic or English name already exists");

    return categoriesRepository.create({ ...data, restaurantId: restaurant.id });
  },

  update: async (userId: string, categoryId: string, data: UpdateCategoryInput) => {
    const restaurant = await resolveRestaurant(userId);
    const category = await resolveOwnedCategory(categoryId, restaurant.id);

    const hasNameChange = data.nameAr !== undefined || data.nameEn !== undefined;

    if (hasNameChange) {
      const duplicate = await categoriesRepository.findDuplicateInRestaurant(
        data.nameAr ?? category.nameAr,
        data.nameEn ?? category.nameEn,
        restaurant.id,
        category.id,
      );
      if (duplicate) throw ApiError.conflict("A category with this Arabic or English name already exists");
    }

    return categoriesRepository.update(categoryId, data);
  },

  delete: async (userId: string, categoryId: string) => {
    const restaurant = await resolveRestaurant(userId);
    await resolveOwnedCategory(categoryId, restaurant.id);
    await categoriesRepository.delete(categoryId);
  },
};
