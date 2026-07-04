import { Router } from "express";
import { authGuard, requireRole } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { adminController } from "./admin.controller";
import {
  adminCreateRestaurantSchema,
  adminCreateUserSchema,
  adminListRestaurantsSchema,
  adminListUsersSchema,
  adminRestaurantParamSchema,
  adminUpdateRestaurantSchema,
  adminUpdateUserSchema,
  adminUserParamSchema,
  adminUserStatusSchema,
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
 *     summary: List platform users with role and restaurant relation
 *     tags: [Super Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Matches fullName or email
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
 *         name: role
 *         schema:
 *           type: string
 *           enum: [super_admin, admin]
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, suspended]
 *     responses:
 *       200:
 *         description: Paginated users, newest first — password never included
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 */
router.get("/users", validate(adminListUsersSchema), adminController.listUsers);

/**
 * @swagger
 * /admin/users:
 *   post:
 *     summary: Create a platform user (Super Admin or Restaurant Admin)
 *     description: >
 *       Generates a temporary password and returns it once in the response —
 *       it is never stored or shown again. A Restaurant Admin must be
 *       assigned an existing restaurantId; assigning a restaurant that
 *       already has an owner transfers ownership to this new user (the
 *       previous owner keeps their account but loses the restaurant link).
 *       Super Admin users cannot be assigned a restaurant.
 *     tags: [Super Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, email, role]
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Sara Al-Kaabi
 *               email:
 *                 type: string
 *                 format: email
 *               role:
 *                 type: string
 *                 enum: [super_admin, admin]
 *               restaurantId:
 *                 type: string
 *                 format: uuid
 *                 description: Required when role is admin, forbidden when role is super_admin
 *     responses:
 *       201:
 *         description: User created — includes generated credentials
 *       400:
 *         description: Validation error (e.g. Restaurant Admin without a restaurantId)
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: restaurantId does not match any restaurant
 *       409:
 *         description: Email already in use
 */
router.post("/users", validate(adminCreateUserSchema), adminController.createUser);

/**
 * @swagger
 * /admin/users/{id}:
 *   patch:
 *     summary: Update a user's profile, role, restaurant assignment, and/or status
 *     description: >
 *       Changing role to super_admin is rejected while the user still owns a
 *       restaurant (reassign it to another admin first). Changing role to
 *       admin requires a restaurantId (either already owned or supplied in
 *       this request); assigning a different restaurant than the one they
 *       already own is rejected — reassign that restaurant first. You cannot
 *       edit your own role, and cannot suspend your own account or the last
 *       remaining active Super Admin through this endpoint's status field.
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
 *               fullName:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               role:
 *                 type: string
 *                 enum: [super_admin, admin]
 *               restaurantId:
 *                 type: string
 *                 format: uuid
 *               status:
 *                 type: string
 *                 enum: [active, suspended]
 *     responses:
 *       200:
 *         description: Updated user
 *       400:
 *         description: >
 *           Validation error (e.g. Restaurant Admin without a restaurant),
 *           attempted self-role-edit, or attempted self-suspend
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: User or restaurantId not found
 *       409:
 *         description: >
 *           Email already in use, a restaurant-ownership conflict, or an
 *           attempt to suspend the last remaining active Super Admin
 */
router.patch("/users/:id", validate(adminUpdateUserSchema), adminController.updateUser);

/**
 * @swagger
 * /admin/users/{id}/status:
 *   patch:
 *     summary: Suspend or activate a user account
 *     description: >
 *       A suspended user cannot log in (existing, already-issued tokens
 *       remain valid until they naturally expire — there is no token
 *       revocation store). Super admins cannot suspend their own account,
 *       nor the last remaining active Super Admin.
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [active, suspended]
 *     responses:
 *       200:
 *         description: Updated user id and status
 *       400:
 *         description: Attempted to suspend your own account
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: User not found
 *       409:
 *         description: Attempted to suspend the last remaining active Super Admin
 */
router.patch("/users/:id/status", validate(adminUserStatusSchema), adminController.updateUserStatus);

/**
 * @swagger
 * /admin/users/{id}/reset-password:
 *   post:
 *     summary: Generate a new temporary password for a user
 *     description: >
 *       Returns the new temporary password once in the response — it is
 *       never stored in plain text or shown again.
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
 *         description: New credentials generated
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: User not found
 */
router.post(
  "/users/:id/reset-password",
  validate(adminUserParamSchema),
  adminController.resetUserPassword,
);

/**
 * @swagger
 * /admin/users/{id}:
 *   delete:
 *     summary: Soft-delete a user (suspend)
 *     description: >
 *       The project has no soft-delete (deletedAt) pattern, so this sets the
 *       user's status to "suspended" instead of removing any row — identical
 *       to PATCH /users/{id}/status with status "suspended". Cannot delete
 *       your own account, nor the last remaining active Super Admin.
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
 *         description: User soft-deleted (status set to suspended)
 *       400:
 *         description: Attempted to delete your own account
 *       401:
 *         description: Missing or invalid token
 *       403:
 *         description: Authenticated user is not a super_admin
 *       404:
 *         description: User not found
 *       409:
 *         description: Attempted to delete the last remaining active Super Admin
 */
router.delete("/users/:id", validate(adminUserParamSchema), adminController.deleteUser);

export default router;
