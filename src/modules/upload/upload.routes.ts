import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { uploadController } from "./upload.controller";
import { coverUploader, logoUploader, productUploader } from "./upload.middleware";

/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: File upload endpoints
 */

const router = Router();

/**
 * @swagger
 * /upload/logo:
 *   post:
 *     summary: Upload a restaurant logo
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Image file (jpg, jpeg, png, webp — max 5MB)
 *     responses:
 *       200:
 *         description: File uploaded, returns public URL
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   example: http://localhost:4000/uploads/logos/uuid.png
 *       400:
 *         description: No file provided or invalid file type
 *       401:
 *         description: Missing or invalid token
 */
router.post("/logo", authGuard, logoUploader.single("file"), uploadController.uploadLogo);

/**
 * @swagger
 * /upload/cover:
 *   post:
 *     summary: Upload a restaurant cover image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Image file (jpg, jpeg, png, webp — max 5MB)
 *     responses:
 *       200:
 *         description: File uploaded, returns public URL
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   example: http://localhost:4000/uploads/covers/uuid.jpg
 *       400:
 *         description: No file provided or invalid file type
 *       401:
 *         description: Missing or invalid token
 */
router.post("/cover", authGuard, coverUploader.single("file"), uploadController.uploadCover);

/**
 * @swagger
 * /upload/product:
 *   post:
 *     summary: Upload a product image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Image file (jpg, jpeg, png, webp — max 5MB)
 *     responses:
 *       200:
 *         description: File uploaded, returns public URL
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   example: http://localhost:4000/uploads/products/uuid.webp
 *       400:
 *         description: No file provided or invalid file type
 *       401:
 *         description: Missing or invalid token
 */
router.post("/product", authGuard, productUploader.single("file"), uploadController.uploadProduct);

export default router;
