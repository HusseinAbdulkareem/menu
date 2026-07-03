import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { tableRequestsController } from "./tableRequests.controller";
import { createTableRequestSchema } from "./tableRequests.schemas";

const router = Router();

/**
 * @swagger
 * /public/table-requests:
 *   post:
 *     summary: Create a table assistance request — no authentication required
 *     description: >
 *       Customers scanning a table QR code call this to request a waiter,
 *       water, the bill, or help. Creates a "pending" request and emits a
 *       `table-request:new` Socket.IO event to the restaurant's dashboard
 *       room. No customer login required.
 *     tags: [Public]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [restaurantSlug, tableCode, type]
 *             properties:
 *               restaurantSlug:
 *                 type: string
 *                 pattern: "^[a-z0-9-]+$"
 *                 example: bella-italia
 *               tableCode:
 *                 type: string
 *                 description: The table's QR code value
 *                 example: bella-italia-t01
 *               type:
 *                 type: string
 *                 enum: [waiter, water, bill, help]
 *                 example: water
 *     responses:
 *       201:
 *         description: Table request created
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 id: "uuid"
 *                 restaurantId: "uuid"
 *                 tableId: "uuid"
 *                 tableCode: "bella-italia-t01"
 *                 type: water
 *                 status: pending
 *                 createdAt: "2026-07-03T12:00:00.000Z"
 *                 updatedAt: "2026-07-03T12:00:00.000Z"
 *                 completedAt: null
 *       400:
 *         description: Validation error
 *       404:
 *         description: Restaurant or table not found
 */
router.post("/table-requests", validate(createTableRequestSchema), tableRequestsController.createPublic);

export default router;
