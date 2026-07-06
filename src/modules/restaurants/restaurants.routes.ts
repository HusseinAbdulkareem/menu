import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { restaurantsController } from "./restaurants.controller";
import { updateRestaurantSchema, updateRestaurantThemeSchema } from "./restaurants.schemas";

/**
 * @swagger
 * tags:
 *   name: Restaurants
 *   description: Restaurant management endpoints
 */

const router = Router();

/**
 * @swagger
 * /restaurants/me:
 *   get:
 *     summary: Get the authenticated user's restaurant
 *     description: >
 *       Includes openingTime, closingTime, closedDays, and timezone (raw
 *       stored values — the computed isOpen/status/nextOpen/nextClose fields
 *       are only exposed on the public menu endpoint).
 *     tags: [Restaurants]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Restaurant object
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Restaurant not found
 */
router.get("/me", authGuard, restaurantsController.getMe);

/**
 * @swagger
 * /restaurants/me:
 *   put:
 *     summary: Update the authenticated user's restaurant
 *     tags: [Restaurants]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Saffron Table
 *               description:
 *                 type: string
 *                 nullable: true
 *                 example: Authentic Middle Eastern cuisine
 *               phone:
 *                 type: string
 *                 nullable: true
 *                 example: "+9647801234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 nullable: true
 *               address:
 *                 type: string
 *                 nullable: true
 *               logo:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               coverImage:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               currency:
 *                 type: string
 *                 example: IQD
 *               language:
 *                 type: string
 *                 example: ar
 *               workingHours:
 *                 type: string
 *                 nullable: true
 *                 example: "Sat-Thu 10am-11pm"
 *               openingTime:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "08:00"
 *                 description: >
 *                   HH:mm. Must be provided together with closingTime (both set,
 *                   or both null to clear). Omit both to leave hours unchanged.
 *               closingTime:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "23:00"
 *                 description: >
 *                   HH:mm. May be numerically earlier than openingTime for an
 *                   overnight schedule (e.g. 18:00 -> 02:00).
 *               closedDays:
 *                 type: array
 *                 nullable: true
 *                 items:
 *                   type: string
 *                   enum: [Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday]
 *                 example: ["Friday"]
 *               timezone:
 *                 type: string
 *                 nullable: true
 *                 example: "Asia/Baghdad"
 *                 description: Stored for future use — not yet applied to status calculations.
 *               instagram:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               facebook:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               tiktok:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               website:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               primaryColor:
 *                 type: string
 *                 example: "#F97316"
 *               secondaryColor:
 *                 type: string
 *                 example: "#FBBF24"
 *               selectedTemplateId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Restaurant updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Restaurant not found
 */
router.put("/me", authGuard, validate(updateRestaurantSchema), restaurantsController.updateMe);

/**
 * @swagger
 * /restaurants/me/template:
 *   patch:
 *     summary: Set the authenticated user's restaurant menu theme
 *     description: >
 *       Persists the client-menu visual theme so it survives across
 *       sessions/devices. Distinct from `selectedTemplateId` (a relation to
 *       the Template table) — `menuTheme` is a plain enum column with a fixed
 *       set of allowed values. A Super Admin who has logged in as a
 *       restaurant owner (via login-as) uses this endpoint the same way,
 *       since the impersonation token carries the owner's own userId.
 *     tags: [Restaurants]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [menuTheme]
 *             properties:
 *               menuTheme:
 *                 type: string
 *                 enum: [default, elegant, modernCafe, fastFood, luxuryArabic, japaneseMinimal, streetFood]
 *                 example: modernCafe
 *     responses:
 *       200:
 *         description: Restaurant theme updated successfully
 *       400:
 *         description: Validation error (unknown menuTheme value)
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Restaurant not found
 */
router.patch(
  "/me/template",
  authGuard,
  validate(updateRestaurantThemeSchema),
  restaurantsController.updateMyTheme,
);

export default router;
