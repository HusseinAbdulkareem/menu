import { prisma } from "../../database";

/**
 * Fetches everything needed to render a public menu in a single query.
 *
 * - Only available products are included (isAvailable = true).
 * - Products ordered: featured first, then newest.
 * - Categories ordered: by sortOrder ASC, then createdAt ASC. Each category's
 *   availabilityMode/availableFrom/availableTo are selected so the service
 *   layer can filter out categories outside their scheduled time window.
 * - The restaurant's openingTime/closingTime/closedDays/timezone are selected
 *   so the service layer can compute a live isOpen/status/nextOpen/nextClose.
 * - Each product includes its option groups (sortOrder ASC), each with its
 *   available values (sortOrder ASC) — used to render product customization.
 * - Each product also includes its extra groups (sortOrder ASC), each with its
 *   available extras (sortOrder ASC) — used to render optional add-ons.
 * - Empty restaurant-internal fields (userId, email, timestamps) are excluded.
 */
export const publicRepository = {
  findMenuBySlug: (slug: string) =>
    prisma.restaurant.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        nameAr: true,
        nameEn: true,
        descriptionAr: true,
        descriptionEn: true,
        logo: true,
        coverImage: true,
        phone: true,
        address: true,
        primaryColor: true,
        secondaryColor: true,
        currency: true,
        language: true,
        workingHours: true,
        instagram: true,
        facebook: true,
        tiktok: true,
        website: true,
        selectedTemplateId: true,
        menuTheme: true,
        openingTime: true,
        closingTime: true,
        closedDays: true,
        timezone: true,
        categories: {
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
          select: {
            id: true,
            nameAr: true,
            nameEn: true,
            sortOrder: true,
            availabilityMode: true,
            availableFrom: true,
            availableTo: true,
            products: {
              where: { isAvailable: true },
              orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
              select: {
                id: true,
                nameAr: true,
                nameEn: true,
                descriptionAr: true,
                descriptionEn: true,
                image: true,
                price: true,
                isFeatured: true,
                featuredType: true,
                isAvailable: true,
                optionGroups: {
                  orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
                  select: {
                    id: true,
                    nameAr: true,
                    nameEn: true,
                    selectionType: true,
                    isRequired: true,
                    minSelections: true,
                    maxSelections: true,
                    sortOrder: true,
                    values: {
                      where: { isAvailable: true },
                      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
                      select: {
                        id: true,
                        nameAr: true,
                        nameEn: true,
                        priceAdjustment: true,
                        sortOrder: true,
                        isAvailable: true,
                      },
                    },
                  },
                },
                extraGroups: {
                  orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
                  select: {
                    id: true,
                    nameAr: true,
                    nameEn: true,
                    isRequired: true,
                    minSelections: true,
                    maxSelections: true,
                    sortOrder: true,
                    extras: {
                      where: { isAvailable: true },
                      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
                      select: {
                        id: true,
                        nameAr: true,
                        nameEn: true,
                        price: true,
                        sortOrder: true,
                        isAvailable: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
};
