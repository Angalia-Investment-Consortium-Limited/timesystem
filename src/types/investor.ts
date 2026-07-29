import { z } from "zod";
import { BaseEntitySchema, StatusSchema } from "./index";

export const InvestorSchema = BaseEntitySchema.extend({
  investorName: z.string().min(1, "Investor Name is required"),
  companyName: z.string().min(1, "Company Name is required"),
  registrationNumber: z.string().optional(),
  tin: z.string().optional(),
  
  // Lookup IDs and denormalized names (as advised)
  countryId: z.string().min(1, "Country is required"),
  countryName: z.string().optional(),
  sectorId: z.string().min(1, "Sector is required"),
  sectorName: z.string().optional(),
  regionId: z.string().min(1, "Region is required"),
  regionName: z.string().optional(),
  districtId: z.string().optional(),
  districtName: z.string().optional(),
  
  phone: z.string().optional(),
  email: z.string().email("Invalid email address").optional().or(z.literal('')),
  website: z.string().url("Invalid URL").optional().or(z.literal('')),
  
  assignedOfficerId: z.string().optional(),
  assignedOfficerName: z.string().optional(),
  
  status: StatusSchema.default("active"),
  
  investmentValue: z.number().min(0).default(0), // Total investment value (could be calculated or stored)
  investorSince: z.string().optional(), // ISO date string
});

export type Investor = z.infer<typeof InvestorSchema>;
