import { Router } from "express";
import { authGuard } from "../auth/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { productsController } from "./products.controller";
import {
  createProductSchema,
  listProductsSchema,
  productParamSchema,
  updateProductSchema,
} from "./products.schemas";

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management endpoints
 */

const router = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: List products for the authenticated restaurant
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search across nameAr, nameEn, descriptionAr, descriptionEn
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by category
 *       - in: query
 *         name: featured
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filter by featured status
 *       - in: query
 *         name: available
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filter by availability
 *     responses:
 *       200:
 *         description: Array of bilingual products, featured first then newest
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 - id: "uuid"
 *                   nameAr: "برغر لحم"
 *                   nameEn: "Beef Burger"
 *                   descriptionAr: "لحم بقري مع جبن"
 *                   descriptionEn: "Beef with cheddar cheese"
 *                   price: "12.5"
 *                   isFeatured: true
 *                   featuredType: chef_choice
 *       401:
 *         description: Missing or invalid token
 */
router.get("/", authGuard, validate(listProductsSchema), productsController.getAll);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a single product (must belong to authenticated restaurant)
 *     tags: [Products]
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
 *         description: Bilingual product object
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.get("/:id", authGuard, validate(productParamSchema), productsController.getOne);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a bilingual product for the authenticated restaurant
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nameAr, nameEn, price]
 *             properties:
 *               nameAr:
 *                 type: string
 *                 maxLength: 200
 *                 example: برغر لحم
 *               nameEn:
 *                 type: string
 *                 maxLength: 200
 *                 example: Beef Burger
 *               descriptionAr:
 *                 type: string
 *                 nullable: true
 *                 example: لحم بقري مع جبن شيدر
 *               descriptionEn:
 *                 type: string
 *                 nullable: true
 *                 example: Beef with cheddar cheese
 *               price:
 *                 type: number
 *                 format: float
 *                 example: 12.5
 *               image:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               categoryId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *               isAvailable:
 *                 type: boolean
 *                 default: true
 *               isFeatured:
 *                 type: boolean
 *                 default: false
 *               featuredType:
 *                 type: string
 *                 enum: [none, chef_choice, most_ordered]
 *                 default: none
 *     responses:
 *       201:
 *         description: Product created
 *       400:
 *         description: Validation error or invalid category
 *       401:
 *         description: Missing or invalid token
 */
router.post("/", authGuard, validate(createProductSchema), productsController.create);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update a bilingual product (must belong to authenticated restaurant)
 *     tags: [Products]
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
 *               descriptionAr:
 *                 type: string
 *                 nullable: true
 *               descriptionEn:
 *                 type: string
 *                 nullable: true
 *               price:
 *                 type: number
 *               image:
 *                 type: string
 *                 format: uri
 *                 nullable: true
 *               categoryId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *               isAvailable:
 *                 type: boolean
 *               isFeatured:
 *                 type: boolean
 *               featuredType:
 *                 type: string
 *                 enum: [none, chef_choice, most_ordered]
 *     responses:
 *       200:
 *         description: Product updated
 *       400:
 *         description: Validation error or invalid category
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.put("/:id", authGuard, validate(updateProductSchema), productsController.update);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete a product (must belong to authenticated restaurant)
 *     tags: [Products]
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
 *         description: Product deleted
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 */
router.delete("/:id", authGuard, validate(productParamSchema), productsController.delete);

export default router;
