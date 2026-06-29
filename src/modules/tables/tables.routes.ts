import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { tablesController } from "./tables.controller";
import { createTableSchema, tableParamSchema, updateTableSchema } from "./tables.schemas";

/**
 * @swagger
 * tags:
 *   name: Tables
 *   description: Table and QR-code management endpoints
 */

const router = Router();

/**
 * @swagger
 * /tables:
 *   get:
 *     summary: List all tables for the authenticated restaurant
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Array of tables with slug and menuUrl, sorted newest first
 *       401:
 *         description: Missing or invalid token
 */
router.get("/", authGuard, tablesController.getAll);

/**
 * @swagger
 * /tables/{id}:
 *   get:
 *     summary: Get a single table (must belong to authenticated restaurant)
 *     tags: [Tables]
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
 *         description: Table object with slug and menuUrl
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Table not found
 */
router.get("/:id", authGuard, validate(tableParamSchema), tablesController.getOne);

/**
 * @swagger
 * /tables:
 *   post:
 *     summary: Create a table for the authenticated restaurant
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *                 example: Table 1
 *               capacity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 4
 *     responses:
 *       201:
 *         description: Table created with auto-generated qrCode, slug, and menuUrl
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 */
router.post("/", authGuard, validate(createTableSchema), tablesController.create);

/**
 * @swagger
 * /tables/{id}:
 *   put:
 *     summary: Update a table (must belong to authenticated restaurant)
 *     tags: [Tables]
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
 *               name:
 *                 type: string
 *                 maxLength: 100
 *                 example: VIP Table
 *               capacity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 8
 *               isActive:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Table updated (qrCode unchanged, slug recomputed from new name)
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Table not found
 */
router.put("/:id", authGuard, validate(updateTableSchema), tablesController.update);

/**
 * @swagger
 * /tables/{id}:
 *   delete:
 *     summary: Delete a table (must belong to authenticated restaurant)
 *     tags: [Tables]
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
 *         description: Table deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Table not found
 */
router.delete("/:id", authGuard, validate(tableParamSchema), tablesController.delete);

/**
 * @swagger
 * /tables/{id}/scan:
 *   post:
 *     summary: Record a QR-code scan — public, no auth required
 *     tags: [Tables]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Table UUID
 *     responses:
 *       200:
 *         description: Scan recorded, returns new scanCount
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 scanCount:
 *                   type: integer
 *                   example: 42
 *       404:
 *         description: Table not found
 */
router.post("/:id/scan", validate(tableParamSchema), tablesController.recordScan);

export default router;
