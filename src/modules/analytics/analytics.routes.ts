import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { analyticsController } from "./analytics.controller";
import { menuVisitsQuerySchema } from "./analytics.schemas";

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Restaurant-scoped analytics endpoints
 */

const router = Router();

/**
 * @swagger
 * /analytics/menu-visits:
 *   get:
 *     summary: Get public-menu visit analytics for the authenticated restaurant
 *     description: >
 *       Returns visit totals (all-time, today, this week, this month), a daily
 *       time series for the requested window, and a breakdown by device type.
 *       Restaurant-scoped — owners only ever see their own restaurant's data.
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: days
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 90
 *           default: 30
 *         description: Size of the daily/device breakdown window in days (default 30, max 90)
 *     responses:
 *       200:
 *         description: Menu visit analytics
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
 *                     summary:
 *                       type: object
 *                       properties:
 *                         total:
 *                           type: integer
 *                           example: 1204
 *                         today:
 *                           type: integer
 *                           example: 18
 *                         thisWeek:
 *                           type: integer
 *                           example: 96
 *                         thisMonth:
 *                           type: integer
 *                           example: 410
 *                     daily:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           date:
 *                             type: string
 *                             example: "2026-07-01"
 *                           views:
 *                             type: integer
 *                             example: 12
 *                     devices:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           deviceType:
 *                             type: string
 *                             enum: [mobile, tablet, desktop, unknown]
 *                             example: mobile
 *                           views:
 *                             type: integer
 *                             example: 10
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Restaurant not found
 */
router.get(
  "/menu-visits",
  authGuard,
  validate(menuVisitsQuerySchema),
  analyticsController.getMenuVisits,
);

export default router;
