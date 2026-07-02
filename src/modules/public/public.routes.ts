import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { publicController } from "./public.controller";
import { publicMenuParamSchema, trackMenuVisitSchema } from "./public.schemas";

/**
 * @swagger
 * tags:
 *   name: Public
 *   description: Public menu endpoints — no authentication required
 */

const router = Router();

/**
 * @swagger
 * /public/menu/{restaurantSlug}:
 *   get:
 *     summary: Get the full public menu for a restaurant
 *     description: >
 *       Returns the restaurant info plus all categories (with sortOrder ASC)
 *       and their available products (featured first, then newest). Each
 *       product includes its customization option groups (with values) and
 *       its extra groups (with extras) for optional add-ons.
 *       Categories with zero available products are excluded. Categories with
 *       availabilityMode "scheduled" are also excluded unless the current
 *       server time falls within [availableFrom, availableTo) — including
 *       overnight windows such as 18:00 -> 02:00. The availabilityMode,
 *       availableFrom, and availableTo fields are internal scheduling data
 *       and are not included in the response.
 *       No authentication required.
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: restaurantSlug
 *         required: true
 *         schema:
 *           type: string
 *           pattern: "^[a-z0-9-]+$"
 *           example: my-restaurant
 *         description: Restaurant slug (lowercase letters, digits, hyphens)
 *     responses:
 *       200:
 *         description: Full menu returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Success
 *                 data:
 *                   type: object
 *                   properties:
 *                     restaurant:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           format: uuid
 *                         slug:
 *                           type: string
 *                           example: my-restaurant
 *                         nameAr:
 *                           type: string
 *                           example: مطعم السفرون
 *                         nameEn:
 *                           type: string
 *                           example: Saffron Restaurant
 *                         descriptionAr:
 *                           type: string
 *                           nullable: true
 *                         descriptionEn:
 *                           type: string
 *                           nullable: true
 *                         logo:
 *                           type: string
 *                           nullable: true
 *                         coverImage:
 *                           type: string
 *                           nullable: true
 *                         phone:
 *                           type: string
 *                           nullable: true
 *                         address:
 *                           type: string
 *                           nullable: true
 *                         primaryColor:
 *                           type: string
 *                           example: "#F97316"
 *                         secondaryColor:
 *                           type: string
 *                           example: "#FBBF24"
 *                         currency:
 *                           type: string
 *                           example: USD
 *                         language:
 *                           type: string
 *                           example: ar
 *                         workingHours:
 *                           type: string
 *                           nullable: true
 *                         instagram:
 *                           type: string
 *                           nullable: true
 *                         facebook:
 *                           type: string
 *                           nullable: true
 *                         tiktok:
 *                           type: string
 *                           nullable: true
 *                         website:
 *                           type: string
 *                           nullable: true
 *                         selectedTemplateId:
 *                           type: string
 *                           nullable: true
 *                     categories:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           nameAr:
 *                             type: string
 *                             example: مشويات
 *                           nameEn:
 *                             type: string
 *                             example: Grills
 *                           sortOrder:
 *                             type: integer
 *                             example: 1
 *                           products:
 *                             type: array
 *                             items:
 *                               type: object
 *                               properties:
 *                                 id:
 *                                   type: string
 *                                   format: uuid
 *                                 nameAr:
 *                                   type: string
 *                                 nameEn:
 *                                   type: string
 *                                 descriptionAr:
 *                                   type: string
 *                                   nullable: true
 *                                 descriptionEn:
 *                                   type: string
 *                                   nullable: true
 *                                 image:
 *                                   type: string
 *                                   nullable: true
 *                                 price:
 *                                   type: string
 *                                   example: "12.50"
 *                                 isFeatured:
 *                                   type: boolean
 *                                 isAvailable:
 *                                   type: boolean
 *                                   example: true
 *                                 optionGroups:
 *                                   type: array
 *                                   items:
 *                                     type: object
 *                                     properties:
 *                                       id:
 *                                         type: string
 *                                         format: uuid
 *                                       nameAr:
 *                                         type: string
 *                                         example: الحجم
 *                                       nameEn:
 *                                         type: string
 *                                         example: Size
 *                                       selectionType:
 *                                         type: string
 *                                         enum: [single, multiple]
 *                                       isRequired:
 *                                         type: boolean
 *                                       minSelections:
 *                                         type: integer
 *                                       maxSelections:
 *                                         type: integer
 *                                       sortOrder:
 *                                         type: integer
 *                                       values:
 *                                         type: array
 *                                         items:
 *                                           type: object
 *                                           properties:
 *                                             id:
 *                                               type: string
 *                                               format: uuid
 *                                             nameAr:
 *                                               type: string
 *                                               example: كبير
 *                                             nameEn:
 *                                               type: string
 *                                               example: Large
 *                                             priceAdjustment:
 *                                               type: string
 *                                               example: "1.50"
 *                                             sortOrder:
 *                                               type: integer
 *                                             isAvailable:
 *                                               type: boolean
 *                                 extraGroups:
 *                                   type: array
 *                                   items:
 *                                     type: object
 *                                     properties:
 *                                       id:
 *                                         type: string
 *                                         format: uuid
 *                                       nameAr:
 *                                         type: string
 *                                         example: إضافات
 *                                       nameEn:
 *                                         type: string
 *                                         example: Extras
 *                                       isRequired:
 *                                         type: boolean
 *                                       minSelections:
 *                                         type: integer
 *                                       maxSelections:
 *                                         type: integer
 *                                       sortOrder:
 *                                         type: integer
 *                                       extras:
 *                                         type: array
 *                                         items:
 *                                           type: object
 *                                           properties:
 *                                             id:
 *                                               type: string
 *                                               format: uuid
 *                                             nameAr:
 *                                               type: string
 *                                               example: جبنة إضافية
 *                                             nameEn:
 *                                               type: string
 *                                               example: Extra Cheese
 *                                             price:
 *                                               type: string
 *                                               example: "2000.00"
 *                                             sortOrder:
 *                                               type: integer
 *                                             isAvailable:
 *                                               type: boolean
 *       400:
 *         description: Invalid slug format
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Validation failed
 *       404:
 *         description: Restaurant not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Restaurant not found
 */
router.get(
  "/menu/:restaurantSlug",
  validate(publicMenuParamSchema),
  publicController.getMenu,
);

/**
 * @swagger
 * /public/menu/{restaurantSlug}/visit:
 *   post:
 *     summary: Record a public menu visit (page load) — no authentication required
 *     description: >
 *       Fire-and-forget analytics beacon. Looks up the restaurant by slug,
 *       records a MenuVisit with the detected device type, user agent, referrer,
 *       and a one-way hash of the caller's IP (never the raw address). Does not
 *       affect or block the public menu endpoint.
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: restaurantSlug
 *         required: true
 *         schema:
 *           type: string
 *           pattern: "^[a-z0-9-]+$"
 *           example: my-restaurant
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               referrer:
 *                 type: string
 *                 nullable: true
 *                 example: "https://instagram.com/"
 *     responses:
 *       200:
 *         description: Visit recorded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     success:
 *                       type: boolean
 *                       example: true
 *       404:
 *         description: Restaurant not found
 */
router.post(
  "/menu/:restaurantSlug/visit",
  validate(trackMenuVisitSchema),
  publicController.trackVisit,
);

export default router;
