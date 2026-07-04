import { Router } from "express";
import { authGuard, requireRole } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { adminController } from "./admin.controller";
import {
  adminCreateRestaurantSchema,
  adminListRestaurantsSchema,
  adminRestaurantParamSchema,
  adminUpdateRestaurantSchema,
} from "./admin.schemas";

/**
 * @swagger
 * tags:
 *   name: Super Admin
 *   description: >
 *     Platform-wide administration — only accessible to users with the
 *     super_admin role. Restaurant owners (role admin) receive 403 Forbidden
 *     on every endpoint here.
 */

const router = Router();

// Every route below requires a valid JWT AND the super_admin role — applied
// once at the router level so no individual route can be added without it.
router.use(authGuard, requireRole(["super_admin"]));

/**
 * @swagger
 * /admin/restaurants:
 *   get:
 *     summary: List all restaurants on the platform
 *     tags: [Super Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Matches restaurant name (AR/EN), slug, or owner name/email
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, suspended]
 *       - in: query
 *         name: plan
 *         schema:
 *           type: string
 *         description: Reserved for a future subscription-plan feature — accepted but not yet filtered on
 *     responses:
 *       200:
 *         description: Paginated restaurants, newest first, each with owner summary
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 */
router.get("/restaurants", validate(adminListRestaurantsSchema), adminController.listRestaurants);

/**
 * @swagger
 * /admin/restaurants/{id}:
 *   get:
 *     summary: Get full restaurant details, owner info, and resource counts
 *     tags: [Super Admin]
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
 *         description: Restaurant with owner and counts (products, categories, tables, menuVisits)
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: Restaurant not found
 */
router.get("/restaurants/:id", validate(adminRestaurantParamSchema), adminController.getRestaurant);

/**
 * @swagger
 * /admin/restaurants:
 *   post:
 *     summary: Create a restaurant and its owner account
 *     description: >
 *       Generates a temporary password for the new owner and returns it once
 *       in the response — it is never stored or shown again.
 *     tags: [Super Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nameAr, nameEn, ownerFullName, ownerEmail]
 *             properties:
 *               nameAr:
 *                 type: string
 *                 example: مطعم الأصالة
 *               nameEn:
 *                 type: string
 *                 example: Al Asala Restaurant
 *               ownerFullName:
 *                 type: string
 *                 example: Mohannad Ibrahim
 *               ownerEmail:
 *                 type: string
 *                 format: email
 *                 example: owner@al-asala.example
 *     responses:
 *       201:
 *         description: Restaurant and owner created — includes generated credentials
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       409:
 *         description: Owner email already in use
 */
router.post("/restaurants", validate(adminCreateRestaurantSchema), adminController.createRestaurant);

/**
 * @swagger
 * /admin/restaurants/{id}:
 *   patch:
 *     summary: Update a restaurant's profile, its owner, and/or its status
 *     tags: [Super Admin]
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
 *               restaurant:
 *                 type: object
 *                 description: Same fields as PUT /restaurants/me
 *               owner:
 *                 type: object
 *                 properties:
 *                   fullName:
 *                     type: string
 *                   email:
 *                     type: string
 *                     format: email
 *               status:
 *                 type: string
 *                 enum: [active, suspended]
 *     responses:
 *       200:
 *         description: Updated restaurant with owner
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: Restaurant not found
 *       409:
 *         description: Owner email already in use
 */
router.patch(
  "/restaurants/:id",
  validate(adminUpdateRestaurantSchema),
  adminController.updateRestaurant,
);

/**
 * @swagger
 * /admin/restaurants/{id}:
 *   delete:
 *     summary: Disable a restaurant (soft delete)
 *     description: >
 *       The project has no soft-delete (deletedAt) pattern, so this sets the
 *       restaurant's status to "suspended" instead of removing any row.
 *     tags: [Super Admin]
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
 *         description: Restaurant disabled (status set to suspended)
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: Restaurant not found
 */
router.delete("/restaurants/:id", validate(adminRestaurantParamSchema), adminController.disableRestaurant);

/**
 * @swagger
 * /admin/restaurants/{id}/login-as:
 *   post:
 *     summary: Issue a JWT that logs in as this restaurant's owner
 *     description: >
 *       Never reads, changes, or requires the owner's password — a fresh JWT
 *       is signed directly for the owner's userId/role.
 *     tags: [Super Admin]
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
 *         description: Token issued, scoped to the target restaurant's owner
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: Restaurant not found
 */
router.post(
  "/restaurants/:id/login-as",
  validate(adminRestaurantParamSchema),
  adminController.loginAs,
);

/**
 * @swagger
 * /admin/users:
 *   get:
 *     summary: List every user on the platform with role and restaurant relation
 *     tags: [Super Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All users, newest first — password never included
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 */
router.get("/users", adminController.listUsers);

export default router;
