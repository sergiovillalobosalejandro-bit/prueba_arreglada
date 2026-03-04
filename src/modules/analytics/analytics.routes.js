import { Router } from "express";
import { getSupplierPerformance, getCustomerHistory, getTopProductsByCategory } from "./analytics.controller.js";

const router = Router();

router.get("/suppliers/performance", getSupplierPerformance);
router.get("/customers/:id/history", getCustomerHistory);
router.get("/products/top-selling/:category", getTopProductsByCategory);

export default router;
