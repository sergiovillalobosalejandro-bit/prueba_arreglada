import { customerRepository } from "./customer.repository.js";
import { auditLogService } from "../shared/auditLog.service.js";

export const customerService = {
  async getAllCustomers() {
    return await customerRepository.findAll();
  },

  async getCustomerById(id) {
    return await customerRepository.findById(id);
  },

  async createCustomer(data) {
    const customer = await customerRepository.create(data);
    
    // Log creation
    await auditLogService.log({
      action: "CREATE",
      entity: "CUSTOMER",
      entityId: customer.customer_id,
      data: customer,
      timestamp: new Date()
    });
    
    return customer;
  },

  async updateCustomer(id, data) {
    const customer = await customerRepository.update(id, data);
    
    if (customer) {
      // Log update
      await auditLogService.log({
        action: "UPDATE",
        entity: "CUSTOMER",
        entityId: id,
        data: { before: customer, after: data },
        timestamp: new Date()
      });
    }
    
    return customer;
  },

  async deleteCustomer(id) {
    const customer = await customerRepository.findById(id);
    const deleted = await customerRepository.delete(id);
    
    if (deleted && customer) {
      // Log deletion for audit
      await auditLogService.log({
        action: "DELETE",
        entity: "CUSTOMER",
        entityId: id,
        data: customer,
        timestamp: new Date()
      });
    }
    
    return deleted;
  }
};
