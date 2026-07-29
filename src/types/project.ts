import { z } from "zod";
import { BaseEntitySchema, StatusSchema } from "./index";

export const ProjectSchema = BaseEntitySchema.extend({
  projectName: z.string().min(1, "Project Name is required"),
  projectCode: z.string().min(1, "Project Code is required"),
  
  investorId: z.string().min(1, "Investor is required"),
  investorName: z.string().optional(),
  
  sectorId: z.string().min(1, "Sector is required"),
  sectorName: z.string().optional(),
  regionId: z.string().min(1, "Region is required"),
  regionName: z.string().optional(),
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  
  investmentCommitment: z.number().min(0).default(0),
  
  startDate: z.string().optional(), // ISO date string
  endDate: z.string().optional(), // ISO date string
  
  currentStatusId: z.string().optional(),
  currentStatusName: z.string().optional(),
  completionPercentage: z.number().min(0).max(100).default(0),
  
  assignedOfficerId: z.string().optional(),
  assignedOfficerName: z.string().optional(),
  
  riskLevelId: z.string().optional(),
  priorityLevelId: z.string().optional(),
  
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  
  status: StatusSchema.default("active"),
});

export type Project = z.infer<typeof ProjectSchema>;
