import { z } from "zod";
import { BaseEntitySchema, StatusSchema } from "./base";

export const WorkflowStateSchema = z.enum([
  "draft",
  "submitted",
  "supervisor_review",
  "approved",
  "published",
  "rejected"
]);
export type WorkflowState = z.infer<typeof WorkflowStateSchema>;

export const MonitoringPlanSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  year: z.number().min(2000).max(2100),
  plannedVisits: z.number().default(0),
  completedVisits: z.number().default(0),
  status: StatusSchema.default("active"),
});
export type MonitoringPlan = z.infer<typeof MonitoringPlanSchema>;

export const MonitoringRecordSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  monitoringDate: z.string(), // ISO String
  reportingPeriod: z.string(), // e.g., "Q1 2026"
  officerId: z.string().min(1, "Officer ID is required"),
  officerName: z.string().optional(),
  
  regionId: z.string().optional(),
  sectorId: z.string().optional(),
  
  progressPercentage: z.number().min(0).max(100).default(0),
  capitalInvested: z.number().min(0).default(0),
  jobsCreated: z.number().min(0).default(0),
  localProcurementValue: z.number().min(0).default(0),
  constructionProgress: z.number().min(0).max(100).default(0),
  exportPerformance: z.number().min(0).default(0),
  
  operationalStatus: z.enum(["pre_construction", "construction", "commissioning", "operational", "suspended", "completed"]).default("pre_construction"),
  
  milestonesAchieved: z.array(z.string()).default([]),
  challenges: z.string().optional(),
  risksIdentified: z.array(z.string()).default([]),
  recommendations: z.string().optional(),
  
  supportingDocuments: z.array(z.string()).default([]), // URLs or Object keys
  officerRemarks: z.string().optional(),
  
  workflowState: WorkflowStateSchema.default("draft"),
});
export type MonitoringRecord = z.infer<typeof MonitoringRecordSchema>;

export const MilestoneSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  plannedDate: z.string().optional(),
  actualDate: z.string().optional(),
  status: z.enum(["pending", "in_progress", "completed", "delayed", "cancelled"]).default("pending"),
  completionPercentage: z.number().min(0).max(100).default(0),
  assignedOfficerId: z.string().optional(),
  supportingDocuments: z.array(z.string()).default([]),
  notes: z.string().optional(),
});
export type Milestone = z.infer<typeof MilestoneSchema>;

export const RiskRegisterSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  title: z.string().min(1, "Risk title is required"),
  description: z.string().optional(),
  category: z.enum(["financial", "operational", "compliance", "strategic", "environmental"]).default("operational"),
  probability: z.enum(["low", "medium", "high"]).default("medium"),
  impact: z.enum(["low", "medium", "high"]).default("medium"),
  severity: z.enum(["low", "medium", "high", "critical"]).default("medium"), // Usually calculated from probability * impact
  mitigationPlan: z.string().optional(),
  owner: z.string().optional(), // Could be officer ID or stakeholder
  reviewDate: z.string().optional(),
  status: z.enum(["open", "mitigated", "closed"]).default("open"),
});
export type RiskRegister = z.infer<typeof RiskRegisterSchema>;

export const SiteVisitSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  visitDate: z.string().min(1, "Visit date is required"),
  officerId: z.string().min(1, "Officer ID is required"),
  officerName: z.string().optional(),
  purpose: z.string().min(1, "Purpose is required"),
  findings: z.string().min(1, "Findings are required"),
  recommendations: z.string().optional(),
  photos: z.array(z.string()).default([]), // URLs
  documents: z.array(z.string()).default([]), // URLs
  nextVisitDate: z.string().optional(),
  // Future placeholders
  gpsCoordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  digitalSignatureId: z.string().optional(),
});
export type SiteVisit = z.infer<typeof SiteVisitSchema>;

export const ProjectHealthSchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  status: z.enum(["excellent", "good", "moderate", "needs_attention", "critical"]).default("moderate"),
  score: z.number().min(0).max(100).default(50),
  scheduleHealth: z.enum(["on_track", "at_risk", "delayed"]).default("on_track"),
  financialHealth: z.enum(["on_track", "at_risk", "delayed"]).default("on_track"),
  complianceHealth: z.enum(["compliant", "minor_issues", "major_issues"]).default("compliant"),
  lastCalculatedAt: z.string().optional(),
  reasons: z.array(z.string()).default([]),
});
export type ProjectHealth = z.infer<typeof ProjectHealthSchema>;

export const KPISchema = BaseEntitySchema.extend({
  projectId: z.string().min(1, "Project ID is required"),
  investmentRealizationPercentage: z.number().default(0),
  capitalRemaining: z.number().default(0),
  budgetVariance: z.number().default(0),
  scheduleVariance: z.number().default(0),
  employmentAchievementPercentage: z.number().default(0),
  milestoneCompletionPercentage: z.number().default(0),
  projectCompletionPercentage: z.number().default(0),
  lastCalculatedAt: z.string().optional(),
});
export type KPI = z.infer<typeof KPISchema>;

export const ExecutiveAlertSchema = BaseEntitySchema.extend({
  projectId: z.string().optional(), // Optional, could be system-wide
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  severity: z.enum(["info", "warning", "critical"]).default("info"),
  type: z.enum(["monitoring_overdue", "milestone_overdue", "high_risk", "investment_behind", "certificate_expiring", "system"]).default("system"),
  isRead: z.boolean().default(false),
  actionUrl: z.string().optional(),
});
export type ExecutiveAlert = z.infer<typeof ExecutiveAlertSchema>;

export const MonitoringReportSchema = BaseEntitySchema.extend({
  title: z.string().min(1, "Title is required"),
  type: z.enum(["project", "regional", "sector", "executive_summary", "investment_realization", "kpi_summary"]).default("project"),
  format: z.enum(["pdf", "excel"]).default("pdf"),
  generatedBy: z.string().min(1, "Generator ID is required"),
  generatedAt: z.string(),
  url: z.string().min(1, "Report URL is required"),
  parameters: z.record(z.string(), z.any()).optional(), // Store filters used
});
export type MonitoringReport = z.infer<typeof MonitoringReportSchema>;
