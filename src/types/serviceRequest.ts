import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const ServiceRequestCategorySchema = z.enum([
  "general_inquiry",
  "investment_support",
  "compliance",
  "certificate",
  "inspection",
  "meeting_request",
]);
export type ServiceRequestCategory = z.infer<typeof ServiceRequestCategorySchema>;

export const ServiceRequestStatusSchema = z.enum([
  "open",
  "in_progress",
  "waiting_on_investor",
  "resolved",
  "closed",
]);
export type ServiceRequestStatus = z.infer<typeof ServiceRequestStatusSchema>;

export const ServiceRequestSchema = BaseEntitySchema.extend({
  investorId: z.string(),
  projectId: z.string().optional(),
  
  subject: z.string().min(1, "Subject is required"),
  description: z.string().min(1, "Description is required"),
  
  category: ServiceRequestCategorySchema,
  status: ServiceRequestStatusSchema.default("open"),
  
  assignedTo: z.string().optional(), // Internal officer user ID
  
  attachments: z.array(z.object({
    id: z.string(),
    name: z.string(),
    url: z.string(),
  })).default([]),
});
export type ServiceRequest = z.infer<typeof ServiceRequestSchema>;
