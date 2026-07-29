import { z } from "zod";
import { BaseEntitySchema } from "./index";

export const DocumentSchema = BaseEntitySchema.extend({
  entityId: z.string().min(1, "Entity ID is required"), // Can be investorId or projectId
  entityType: z.enum(["investor", "project"]),
  
  fileName: z.string().min(1, "File Name is required"),
  fileUrl: z.string().url("Valid URL is required"),
  fileSize: z.number().optional(), // in bytes
  mimeType: z.string().optional(),
  
  category: z.string().optional(), // E.g., 'Certificate', 'Report', 'Letter'
  
  uploadedBy: z.string().optional(),
});

export type Document = z.infer<typeof DocumentSchema>;
