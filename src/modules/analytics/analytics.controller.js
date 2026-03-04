import { analyticsService } from "./analytics.service.js";

export const getSupplierPerformance = async (req, res, next) => {
  try {
    const performance = await analyticsService.getSupplierPerformance();
    res.json(performance);
  } catch (error) {
    next(error);
  }
};

export const getCustomerHistory = async (req, res, next) => {
  try {
    const history = await analyticsService.getCustomerPurchaseHistory(req.params.id);
    if (!history || history.length === 0) {
      return res.status(404).json({ message: "No purchase history found for this customer" });
    }
    res.json(history);
  } catch (error) {
    next(error);
  }
};

export const getTopProductsByCategory = async (req, res, next) => {
  try {
    const topProducts = await analyticsService.getTopProductsByCategory(req.params.category);
    if (!topProducts || topProducts.length === 0) {
      return res.status(404).json({ message: "No products found for this category" });
    }
    res.json(topProducts);
  } catch (error) {
    next(error);
  }
};
