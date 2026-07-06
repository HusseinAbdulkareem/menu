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
 *       Returns the restaurant info plus all categories and their available
 *       products (featured first, then newest). Each product includes its
 *       customization option groups (with values) and its extra groups (with
 *       extras) for optional add-ons.
 *       Categories with zero available products are excluded, but no category
 *       is ever hidden based on its schedule — every time-based category is
 *       always returned so customers can still browse the full menu. Each
 *       category includes isCurrentlyActive, computed from availabilityMode/
 *       availableFrom/availableTo (supports overnight windows such as
 *       18:00 -> 02:00). Categories are ordered: currently-active scheduled
 *       categories first, then always-available categories, then inactive
 *       scheduled categories — sortOrder is preserved within each group.
 *       The restaurant object additionally includes openingTime, closingTime,
 *       closedDays, and timezone (raw stored values), plus a live isOpen,
 *       status (OPEN | CLOSED | CLOSED_TODAY), nextOpen, and nextClose
 *       computed from them — supporting overnight hours (e.g. 18:00 -> 02:00).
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
 *                         openingTime:
 *                           type: string
 *                           nullable: true
 *                           example: "08:00"
 *                         closingTime:
 *                           type: string
 *                           nullable: true
 *                           example: "23:00"
 *                         closedDays:
 *                           type: array
 *                           nullable: true
 *                           items:
 *                             type: string
 *                             enum: [Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday]
 *                           example: ["Friday"]
 *                         timezone:
 *                           type: string
 *                           nullable: true
 *                           example: "Asia/Baghdad"
 *                         isOpen:
 *                           type: boolean
 *                           example: true
 *                         status:
 *                           type: string
 *                           enum: [OPEN, CLOSED, CLOSED_TODAY]
 *                           example: OPEN
 *                         nextOpen:
 *                           type: string
 *                           nullable: true
 *                           description: HH:mm of the next opening time, present only while closed.
 *                           example: null
 *                         nextClose:
 *                           type: string
 *                           nullable: true
 *                           description: HH:mm of the next closing time, present only while open.
 *                           example: "23:00"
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
 *                         menuTheme:
 *                           type: string
 *                           nullable: true
 *                           enum: [default, elegant, modernCafe, fastFood, luxuryArabic, japaneseMinimal, streetFood]
 *                           description: >
 *                             Client-menu visual theme selected by the restaurant owner.
 *                             Null falls back to the default theme.
 *                           example: modernCafe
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
 *                           availabilityMode:
 *                             type: string
 *                             enum: [always, scheduled]
 *                             example: scheduled
 *                           availableFrom:
 *                             type: string
 *                             nullable: true
 *                             example: "06:00"
 *                           availableTo:
 *                             type: string
 *                             nullable: true
 *                             example: "11:00"
 *                           isCurrentlyActive:
 *                             type: boolean
 *                             description: >
 *                               True for "always" categories, or "scheduled"
 *                               categories whose window currently includes the
 *                               server time. Used purely for ordering — the
 *                               category is returned either way.
 *                             example: true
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
 *                                 featuredType:
 *                                   type: string
 *                                   enum: [none, chef_choice, most_ordered]
 *                                   example: chef_choice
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
