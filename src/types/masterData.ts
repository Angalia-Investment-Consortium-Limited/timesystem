import { z } from "zod";
import { BaseEntitySchema, StatusSchema } from "./index";

export const MasterDataSchema = BaseEntitySchema.extend({
  name: z.string().min(1, "Name is required"),
  code: z.string().min(1, "Code is required"),
  description: z.string().optional(),
  status: StatusSchema.default("active"),
});

export type MasterData = z.infer<typeof MasterDataSchema>;

// Specific aliases if needed later
export type Region = MasterData;
export type District = MasterData & { regionId?: string }; // Example of extending for specific needs later
export type Sector = MasterData;
export type InvestmentType = MasterData;
export type Country = MasterData;
export type Currency = MasterData;
export type InvestmentStage = MasterData;
export type ProjectCategory = MasterData;
export type RiskLevel = MasterData;
export type PriorityLevel = MasterData;
export type ProjectStatus = MasterData;
