import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { tableRequestsController } from "./tableRequests.controller";
import { listTableRequestsSchema, updateTableRequestSchema } from "./tableRequests.schemas";

/**
 * @swagger
 * tags:
 *   name: TableRequests
 *   description: Restaurant-scoped table assistance requests (waiter, water, bill, help)
 */

const router = Router();

/**
 * @swagger
 * /table-requests:
 *   get:
 *     summary: List table requests for the authenticated restaurant
 *     tags: [TableRequests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, in_progress, completed]
 *         description: Filter by request status
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 50
 *         description: Max rows to return (default 50, max 100)
 *     responses:
 *       200:
 *         description: Array of table requests, newest first
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 - id: "uuid"
 *                   restaurantId: "uuid"
 *                   tableId: "uuid"
 *                   tableCode: "bella-italia-t01"
 *                   type: water
 *                   status: pending
 *                   createdAt: "2026-07-03T12:00:00.000Z"
 *                   updatedAt: "2026-07-03T12:00:00.000Z"
 *                   completedAt: null
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Restaurant not found
 */
router.get("/", authGuard, validate(listTableRequestsSchema), tableRequestsController.getAll);

/**
 * @swagger
 * /table-requests/{id}:
 *   patch:
 *     summary: Update a table request's status (must belong to authenticated restaurant)
 *     description: >
 *       Setting status to "completed" stamps completedAt with the current time.
 *       Moving away from "completed" to any other status clears completedAt.
 *       Emits a `table-request:update` Socket.IO event to the restaurant's
 *       dashboard room.
 *     tags: [TableRequests]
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, completed]
 *                 example: in_progress
 *     responses:
 *       200:
 *         description: Table request updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Table request not found
 */
router.patch(
  "/:id",
  authGuard,
  validate(updateTableRequestSchema),
  tableRequestsController.updateStatus,
);

export default router;
