import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { categoriesController } from "./categories.controller";
import {
  categoryParamSchema,
  createCategorySchema,
  updateCategorySchema,
} from "./categories.schemas";

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category management endpoints
 */

const router = Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: List all categories for the authenticated restaurant
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Array of bilingual categories ordered by sortOrder then createdAt
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 - id: "uuid"
 *                   nameAr: "مشويات"
 *                   nameEn: "Grills"
 *                   sortOrder: 1
 *                   availabilityMode: scheduled
 *                   availableFrom: "17:00"
 *                   availableTo: "23:00"
 *       401:
 *         description: Missing or invalid token
 */
router.get("/", authGuard, categoriesController.getAll);

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a new bilingual category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nameAr, nameEn]
 *             properties:
 *               nameAr:
 *                 type: string
 *                 maxLength: 100
 *                 example: مشويات
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Grills
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *                 example: 1
 *               availabilityMode:
 *                 type: string
 *                 enum: [always, scheduled]
 *                 default: always
 *                 description: >
 *                   "always" shows the category at all times. "scheduled" requires
 *                   both availableFrom and availableTo.
 *               availableFrom:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "17:00"
 *                 description: Required (HH:mm) when availabilityMode is "scheduled".
 *               availableTo:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "23:00"
 *                 description: >
 *                   Required (HH:mm) when availabilityMode is "scheduled". May be
 *                   numerically earlier than availableFrom for an overnight window
 *                   (e.g. 18:00 -> 02:00).
 *     responses:
 *       201:
 *         description: Category created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       409:
 *         description: Category with this Arabic or English name already exists
 */
router.post("/", authGuard, validate(createCategorySchema), categoriesController.create);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Update a bilingual category (must belong to authenticated restaurant)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameAr:
 *                 type: string
 *                 maxLength: 100
 *                 example: مقبلات
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Starters
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *                 example: 2
 *               availabilityMode:
 *                 type: string
 *                 enum: [always, scheduled]
 *                 description: >
 *                   "always" shows the category at all times. "scheduled" requires
 *                   both availableFrom and availableTo in the same request.
 *               availableFrom:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "11:00"
 *               availableTo:
 *                 type: string
 *                 nullable: true
 *                 pattern: "^([01]\\d|2[0-3]):[0-5]\\d$"
 *                 example: "17:00"
 *                 description: May be numerically earlier than availableFrom for an overnight window.
 *     responses:
 *       200:
 *         description: Category updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Category not found
 *       409:
 *         description: Category with this name already exists
 */
router.put("/:id", authGuard, validate(updateCategorySchema), categoriesController.update);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete a category (must belong to authenticated restaurant)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Category deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Category not found
 */
router.delete("/:id", authGuard, validate(categoryParamSchema), categoriesController.delete);

export default router;
