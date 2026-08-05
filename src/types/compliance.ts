import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const ComplianceScoreSchema = z.object({
  overall: z.number(), // 0-100
  financial: z.number().optional(),
  environmental: z.number().optional(),
  operational: z.number().optional(),
  reporting: z.number().optional(),
});
export type ComplianceScore = z.infer<typeof ComplianceScoreSchema>;

export const ComplianceRecordSchema = BaseEntitySchema.extend({
  investorId: z.string(),
  projectId: z.string().optional(),
  
  certificateStatus: z.enum(["active", "expired", "suspended", "revoked", "pending"]),
  certificateExpiryDate: z.any().optional(),
  
  permitStatus: z.enum(["compliant", "non_compliant", "pending_renewal", "not_applicable"]),
  
  score: ComplianceScoreSchema,
  
  upcomingRenewals: z.array(z.object({
    id: z.string(),
    documentName: z.string(),
    dueDate: z.any(),
    status: z.enum(["pending", "submitted", "overdue"]),
  })).default([]),
  
  expiredDocuments: z.array(z.object({
    id: z.string(),
    documentName: z.string(),
    expiredOn: z.any(),
  })).default([]),
  
  pendingActions: z.array(z.object({
    id: z.string(),
    action: z.string(),
    dueDate: z.any().optional(),
    severity: z.enum(["low", "medium", "high", "critical"]),
  })).default([]),
});
export type ComplianceRecord = z.infer<typeof ComplianceRecordSchema>;

export const ComplianceHistorySchema = BaseEntitySchema.extend({
  complianceRecordId: z.string(),
  date: z.any(),
  event: z.string(), // e.g., 'Certificate Renewed', 'Violation Recorded'
  description: z.string().optional(),
  recordedBy: z.string(),
});
export type ComplianceHistory = z.infer<typeof ComplianceHistorySchema>;
