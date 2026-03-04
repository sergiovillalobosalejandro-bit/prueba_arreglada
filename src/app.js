import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import customerRoutes from "./modules/customers/customer.routes.js";
import productRoutes from "./modules/products/product.routes.js";
import orderRoutes from "./modules/orders/order.routes.js";
import supplierRoutes from "./modules/suppliers/supplier.routes.js";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";
import { errorHandler } from "./shared/middleware/errorHandler.js";

const app = express();

// Security and logging middleware
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/analytics", analyticsRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "MegaStore Global API - Running successfully ??" });
});

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
