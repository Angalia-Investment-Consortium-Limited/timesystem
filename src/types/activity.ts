import { z } from "zod";
import { BaseEntitySchema } from "./index";

export const ActivitySchema = BaseEntitySchema.extend({
  entityId: z.string().min(1, "Entity ID is required"), // Can be investorId or projectId
  entityType: z.enum(["investor", "project"]),
  
  userId: z.string().optional(), // User who performed the action
  userName: z.string().optional(),
  
  timestamp: z.string().min(1, "Timestamp is required"), // ISO date string
  description: z.string().min(1, "Description is required"),
  
  status: z.string().optional(), // E.g., 'completed', 'pending'
  icon: z.string().optional(), // Lucide icon name, e.g., 'FileText', 'CheckCircle'
});

export type Activity = z.infer<typeof ActivitySchema>;
