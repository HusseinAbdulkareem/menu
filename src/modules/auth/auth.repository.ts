import { prisma } from "../../database";

export const authRepository = {
  findUserByEmail: (email: string) =>
    prisma.user.findUnique({ where: { email } }),

  findUserWithRestaurant: (userId: string) =>
    prisma.user.findUnique({
      where: { id: userId },
      include: { restaurant: true },
    }),

  findRestaurantByUserId: (userId: string) =>
    prisma.restaurant.findUnique({ where: { userId } }),

  isSlugTaken: async (slug: string): Promise<boolean> => {
    const count = await prisma.restaurant.count({ where: { slug } });
    return count > 0;
  },

  findDefaultTemplate: () =>
    prisma.template.findFirst({ orderBy: { name: "asc" } }),

  createUserWithRestaurant: (data: {
    fullName: string;
    email: string;
    hashedPassword: string;
    restaurantName: string;
    restaurantSlug: string;
    templateId?: string;
  }) =>
    prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          fullName: data.fullName,
          email: data.email,
          password: data.hashedPassword,
        },
      });

      const restaurant = await tx.restaurant.create({
        data: {
          userId: user.id,
          nameAr: data.restaurantName,
          nameEn: data.restaurantName,
          slug: data.restaurantSlug,
          selectedTemplateId: data.templateId ?? null,
        },
      });

      return { user, restaurant };
    }),
};
