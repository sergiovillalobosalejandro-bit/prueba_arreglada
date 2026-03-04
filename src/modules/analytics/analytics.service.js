import { analyticsRepository } from "./analytics.repository.js";

export const analyticsService = {
  async getSupplierPerformance() {
    return await analyticsRepository.getSupplierPerformance();
  },

  async getCustomerPurchaseHistory(customerId) {
    return await analyticsRepository.getCustomerPurchaseHistory(customerId);
  },

  async getTopProductsByCategory(categoryName) {
    return await analyticsRepository.getTopProductsByCategory(categoryName);
  }
};
