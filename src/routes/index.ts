import { Router } from "express";
import adminRoutes from "../modules/admin/admin.routes";
import analyticsRoutes from "../modules/analytics/analytics.routes";
import authRoutes from "../modules/auth/auth.routes";
import categoriesRoutes from "../modules/categories/categories.routes";
import productExtrasRoutes from "../modules/productExtras/productExtras.routes";
import productOptionsRoutes from "../modules/productOptions/productOptions.routes";
import productsRoutes from "../modules/products/products.routes";
import publicRoutes from "../modules/public/public.routes";
import restaurantsRoutes from "../modules/restaurants/restaurants.routes";
import tablesRoutes from "../modules/tables/tables.routes";
import tableRequestsRoutes from "../modules/tableRequests/tableRequests.routes";
import tableRequestsPublicRoutes from "../modules/tableRequests/tableRequests.public.routes";
import uploadRoutes from "../modules/upload/upload.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/restaurants", restaurantsRoutes);
router.use("/categories", categoriesRoutes);
router.use("/products", productsRoutes);
router.use(productOptionsRoutes);
router.use(productExtrasRoutes);
router.use("/tables", tablesRoutes);
router.use("/table-requests", tableRequestsRoutes);
router.use("/upload", uploadRoutes);
router.use("/public", publicRoutes);
router.use("/public", tableRequestsPublicRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/admin", adminRoutes);

export default router;
