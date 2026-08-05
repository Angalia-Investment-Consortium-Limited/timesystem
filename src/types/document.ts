import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const DocumentCategorySchema = z.enum([
  "Investment Certificates",
  "Licenses",
  "Monitoring Reports",
  "Site Visit Reports",
  "Environmental Documents",
  "Land Documents",
  "Project Photos",
  "Correspondence",
  "Contracts",
  "Agreements",
  "Presentations",
  "Reports",
  "Other"
]);

export const DocumentVersionSchema = z.object({
  id: z.string(),
  versionNumber: z.number(),
  fileUrl: z.string(),
  fileSize: z.number().optional(),
  mimeType: z.string().optional(),
  uploadedBy: z.string(),
  uploadedAt: z.any(),
  changeSummary: z.string().optional(),
});
export type DocumentVersion = z.infer<typeof DocumentVersionSchema>;

export const DocumentSchema = BaseEntitySchema.extend({
  entityId: z.string().min(1, "Entity ID is required"), // Can be investorId or projectId
  entityType: z.enum(["investor", "project", "general"]),
  
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  
  currentVersionId: z.string().optional(),
  versions: z.array(DocumentVersionSchema).default([]),
  
  category: DocumentCategorySchema.default("Other"),
  tags: z.array(z.string()).default([]),
  
  ownerId: z.string().optional(),
  relatedProjectId: z.string().optional(),
  relatedInvestorId: z.string().optional(),
  
  expiresAt: z.any().optional(),
});

export type Document = z.infer<typeof DocumentSchema>;
