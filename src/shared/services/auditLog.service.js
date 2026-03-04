import { AuditLog } from "../../database/models/AuditLog.js";

export const auditLogService = {
  async log(logData) {
    try {
      const auditLog = new AuditLog(logData);
      await auditLog.save();
      console.log(`Audit log created: ${logData.action} - ${logData.entity}`);
    } catch (error) {
      console.error("Failed to create audit log:", error);
    }
  },

  async getAuditLogs(entity, entityId) {
    try {
      return await AuditLog.find({ entity, entityId }).sort({ timestamp: -1 });
    } catch (error) {
      console.error("Failed to retrieve audit logs:", error);
      return [];
    }
  },

  async getAllAuditLogs() {
    try {
      return await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    } catch (error) {
      console.error("Failed to retrieve all audit logs:", error);
      return [];
    }
  }
};
