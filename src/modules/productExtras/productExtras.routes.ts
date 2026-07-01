import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { extraGroupsController, extrasController } from "./productExtras.controller";
import {
  createExtraGroupSchema,
  createExtraSchema,
  extraGroupParamSchema,
  extraParamSchema,
  groupIdParamSchema,
  productIdParamSchema,
  updateExtraGroupSchema,
  updateExtraSchema,
} from "./productExtras.schemas";

/**
 * @swagger
 * tags:
 *   name: Product Extras
 *   description: Product extras (optional add-ons) management endpoints
 */

const router = Router();

/**
 * @swagger
 * /products/{productId}/extra-groups:
 *   get:
 *     summary: List extra groups (with their extras) for a product
 *     tags: [Product Extras]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Array of extra groups ordered by sortOrder, each including its extras
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.get(
  "/products/:productId/extra-groups",
  authGuard,
  validate(productIdParamSchema),
  extraGroupsController.getAll,
);

/**
 * @swagger
 * /products/{productId}/extra-groups:
 *   post:
 *     summary: Create an extra group for a product (e.g. Extras, Toppings)
 *     tags: [Product Extras]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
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
 *             required: [nameAr, nameEn]
 *             properties:
 *               nameAr:
 *                 type: string
 *                 maxLength: 100
 *                 example: إضافات
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Extras
 *               isRequired:
 *                 type: boolean
 *                 default: false
 *               minSelections:
 *                 type: integer
 *                 minimum: 0
 *                 default: 0
 *               maxSelections:
 *                 type: integer
 *                 minimum: 1
 *                 default: 1
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *                 example: 0
 *     responses:
 *       201:
 *         description: Extra group created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.post(
  "/products/:productId/extra-groups",
  authGuard,
  validate(createExtraGroupSchema),
  extraGroupsController.create,
);

/**
 * @swagger
 * /extra-groups/{id}:
 *   put:
 *     summary: Update an extra group (must belong to authenticated restaurant)
 *     tags: [Product Extras]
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
 *               nameEn:
 *                 type: string
 *               isRequired:
 *                 type: boolean
 *               minSelections:
 *                 type: integer
 *                 minimum: 0
 *               maxSelections:
 *                 type: integer
 *                 minimum: 1
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *     responses:
 *       200:
 *         description: Extra group updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra group not found
 */
router.put(
  "/extra-groups/:id",
  authGuard,
  validate(updateExtraGroupSchema),
  extraGroupsController.update,
);

/**
 * @swagger
 * /extra-groups/{id}:
 *   delete:
 *     summary: Delete an extra group and its extras (must belong to authenticated restaurant)
 *     tags: [Product Extras]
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
 *         description: Extra group deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra group not found
 */
router.delete(
  "/extra-groups/:id",
  authGuard,
  validate(extraGroupParamSchema),
  extraGroupsController.delete,
);

/**
 * @swagger
 * /extra-groups/{groupId}/extras:
 *   get:
 *     summary: List extras for an extra group
 *     tags: [Product Extras]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Array of extras ordered by sortOrder
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra group not found
 */
router.get(
  "/extra-groups/:groupId/extras",
  authGuard,
  validate(groupIdParamSchema),
  extrasController.getAll,
);

/**
 * @swagger
 * /extra-groups/{groupId}/extras:
 *   post:
 *     summary: Create an extra for an extra group (e.g. Extra Cheese, Bacon)
 *     tags: [Product Extras]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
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
 *             required: [nameAr, nameEn]
 *             properties:
 *               nameAr:
 *                 type: string
 *                 maxLength: 100
 *                 example: جبنة إضافية
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Extra Cheese
 *               price:
 *                 type: number
 *                 format: float
 *                 minimum: 0
 *                 default: 0
 *                 example: 2000
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *                 example: 0
 *               isAvailable:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Extra created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra group not found
 */
router.post(
  "/extra-groups/:groupId/extras",
  authGuard,
  validate(createExtraSchema),
  extrasController.create,
);

/**
 * @swagger
 * /extras/{id}:
 *   put:
 *     summary: Update an extra (must belong to authenticated restaurant)
 *     tags: [Product Extras]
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
 *               nameEn:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *                 minimum: 0
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *               isAvailable:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Extra updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra not found
 */
router.put("/extras/:id", authGuard, validate(updateExtraSchema), extrasController.update);

/**
 * @swagger
 * /extras/{id}:
 *   delete:
 *     summary: Delete an extra (must belong to authenticated restaurant)
 *     tags: [Product Extras]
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
 *         description: Extra deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Extra not found
 */
router.delete("/extras/:id", authGuard, validate(extraParamSchema), extrasController.delete);

export default router;
