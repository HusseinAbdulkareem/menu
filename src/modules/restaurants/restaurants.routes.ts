import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { restaurantsController } from "./restaurants.controller";
import { updateRestaurantSchema } from "./restaurants.schemas";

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

export default router;
