import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { authController } from "./auth.controller";
import { authGuard } from "./auth.middleware";
import { loginSchema, registerSchema } from "./auth.schemas";

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

const router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user and create their restaurant
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, email, password, restaurantName]
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Hussein Abdulkareem
 *               email:
 *                 type: string
 *                 format: email
 *                 example: hussein@menuflow.app
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 example: secret123
 *               restaurantName:
 *                 type: string
 *                 example: Saffron Table
 *     responses:
 *       201:
 *         description: Registration successful — returns user, restaurant, and JWT
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already in use
 */
router.post("/register", validate(registerSchema), authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login and receive a JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: hussein@menuflow.app
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       200:
 *         description: Login successful — returns user, restaurant, and JWT
 *       401:
 *         description: Invalid email or password
 */
router.post("/login", validate(loginSchema), authController.login);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get the authenticated user's profile and restaurant
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns user and restaurant
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: User not found
 */
router.get("/me", authGuard, authController.me);

export default router;
