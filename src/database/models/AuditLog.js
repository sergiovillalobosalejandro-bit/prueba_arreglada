import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: ["CREATE", "UPDATE", "DELETE"]
  },
  entity: {
    type: String,
    required: true,
    enum: ["CUSTOMER", "PRODUCT", "ORDER", "SUPPLIER"]
  },
  entityId: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  userId: {
    type: String,
    required: false // Optional for future authentication
  }
});

// Indexes for performance
auditLogSchema.index({ entity: 1, entityId: 1, timestamp: -1 });
auditLogSchema.index({ action: 1, timestamp: -1 });
auditLogSchema.index({ timestamp: -1 });

export const AuditLog = mongoose.model("AuditLog", auditLogSchema);
