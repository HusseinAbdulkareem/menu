import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { optionGroupsController, optionValuesController } from "./productOptions.controller";
import {
  createOptionGroupSchema,
  createOptionValueSchema,
  groupIdParamSchema,
  optionGroupParamSchema,
  optionValueParamSchema,
  productIdParamSchema,
  updateOptionGroupSchema,
  updateOptionValueSchema,
} from "./productOptions.schemas";

/**
 * @swagger
 * tags:
 *   name: Product Options
 *   description: Product customization (option groups and values) management endpoints
 */

const router = Router();

/**
 * @swagger
 * /products/{productId}/option-groups:
 *   get:
 *     summary: List option groups (with their values) for a product
 *     tags: [Product Options]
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
 *         description: Array of option groups ordered by sortOrder, each including its values
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.get(
  "/products/:productId/option-groups",
  authGuard,
  validate(productIdParamSchema),
  optionGroupsController.getAll,
);

/**
 * @swagger
 * /products/{productId}/option-groups:
 *   post:
 *     summary: Create an option group for a product (e.g. Size, Cooking Level)
 *     tags: [Product Options]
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
 *                 example: الحجم
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Size
 *               selectionType:
 *                 type: string
 *                 enum: [single, multiple]
 *                 default: single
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
 *         description: Option group created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.post(
  "/products/:productId/option-groups",
  authGuard,
  validate(createOptionGroupSchema),
  optionGroupsController.create,
);

/**
 * @swagger
 * /option-groups/{id}:
 *   put:
 *     summary: Update an option group (must belong to authenticated restaurant)
 *     tags: [Product Options]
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
 *               selectionType:
 *                 type: string
 *                 enum: [single, multiple]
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
 *         description: Option group updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option group not found
 */
router.put(
  "/option-groups/:id",
  authGuard,
  validate(updateOptionGroupSchema),
  optionGroupsController.update,
);

/**
 * @swagger
 * /option-groups/{id}:
 *   delete:
 *     summary: Delete an option group and its values (must belong to authenticated restaurant)
 *     tags: [Product Options]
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
 *         description: Option group deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option group not found
 */
router.delete(
  "/option-groups/:id",
  authGuard,
  validate(optionGroupParamSchema),
  optionGroupsController.delete,
);

/**
 * @swagger
 * /option-groups/{groupId}/option-values:
 *   get:
 *     summary: List values for an option group
 *     tags: [Product Options]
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
 *         description: Array of option values ordered by sortOrder
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option group not found
 */
router.get(
  "/option-groups/:groupId/option-values",
  authGuard,
  validate(groupIdParamSchema),
  optionValuesController.getAll,
);

/**
 * @swagger
 * /option-groups/{groupId}/option-values:
 *   post:
 *     summary: Create a value for an option group (e.g. Small, Medium, Large)
 *     tags: [Product Options]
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
 *                 example: كبير
 *               nameEn:
 *                 type: string
 *                 maxLength: 100
 *                 example: Large
 *               priceAdjustment:
 *                 type: number
 *                 format: float
 *                 default: 0
 *                 example: 1.5
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *                 example: 0
 *               isAvailable:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Option value created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option group not found
 */
router.post(
  "/option-groups/:groupId/option-values",
  authGuard,
  validate(createOptionValueSchema),
  optionValuesController.create,
);

/**
 * @swagger
 * /option-values/{id}:
 *   put:
 *     summary: Update an option value (must belong to authenticated restaurant)
 *     tags: [Product Options]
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
 *               priceAdjustment:
 *                 type: number
 *                 format: float
 *               sortOrder:
 *                 type: integer
 *                 minimum: 0
 *               isAvailable:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Option value updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option value not found
 */
router.put(
  "/option-values/:id",
  authGuard,
  validate(updateOptionValueSchema),
  optionValuesController.update,
);

/**
 * @swagger
 * /option-values/{id}:
 *   delete:
 *     summary: Delete an option value (must belong to authenticated restaurant)
 *     tags: [Product Options]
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
 *         description: Option value deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Option value not found
 */
router.delete(
  "/option-values/:id",
  authGuard,
  validate(optionValueParamSchema),
  optionValuesController.delete,
);

export default router;
