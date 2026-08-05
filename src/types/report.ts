import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const ReportTypeSchema = z.enum([
  "executive",
  "board",
  "national",
  "regional",
  "sector",
  "investor_portfolio",
  "monitoring",
  "compliance",
  "risk",
  "employment",
  "project_summary",
]);
export type ReportType = z.infer<typeof ReportTypeSchema>;

export const ReportFormatSchema = z.enum(["pdf", "excel", "csv", "word", "powerpoint"]);
export type ReportFormat = z.infer<typeof ReportFormatSchema>;

export const ReportScheduleFrequencySchema = z.enum(["daily", "weekly", "monthly", "quarterly", "annual"]);
export type ReportScheduleFrequency = z.infer<typeof ReportScheduleFrequencySchema>;

export const ReportSchema = BaseEntitySchema.extend({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  type: ReportTypeSchema,
  parameters: z.record(z.string(), z.any()).optional(), // Any filters applied
  generatedBy: z.string(),
  fileUrl: z.string().url().optional(), // Null if still generating
  format: ReportFormatSchema,
  status: z.enum(["pending", "generating", "completed", "failed"]).default("pending"),
  errorMessage: z.string().optional(),
});
export type Report = z.infer<typeof ReportSchema>;

export const ReportScheduleSchema = BaseEntitySchema.extend({
  name: z.string(),
  description: z.string().optional(),
  reportType: ReportTypeSchema,
  format: ReportFormatSchema,
  parameters: z.record(z.string(), z.any()).optional(),
  frequency: ReportScheduleFrequencySchema,
  recipients: z.array(z.string()).default([]), // Emails or user IDs
  nextRunAt: z.any().optional(),
  lastRunAt: z.any().optional(),
  lastRunStatus: z.enum(["success", "failed"]).optional(),
  isActive: z.boolean().default(true),
  createdBy: z.string(),
});
export type ReportSchedule = z.infer<typeof ReportScheduleSchema>;
