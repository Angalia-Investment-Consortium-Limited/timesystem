import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const UserStatusSchema = z.enum(["active", "inactive", "suspended", "pending_activation"]);
export type UserStatus = z.infer<typeof UserStatusSchema>;

export const DepartmentSchema = BaseEntitySchema.extend({
  name: z.string(),
  description: z.string().optional(),
  managerId: z.string().optional(),
  parentDepartmentId: z.string().optional(), // For hierarchy
  code: z.string().optional(),
});
export type Department = z.infer<typeof DepartmentSchema>;

export const PermissionActionSchema = z.enum([
  "view",
  "create",
  "edit",
  "delete",
  "approve",
  "export",
  "configure",
  "assign",
]);
export type PermissionAction = z.infer<typeof PermissionActionSchema>;

export const ModuleSchema = z.enum([
  "Dashboard",
  "Investors",
  "Projects",
  "Monitoring",
  "SiteVisits",
  "Risks",
  "Milestones",
  "Reports",
  "Analytics",
  "Communications",
  "Administration",
  "Settings",
  "DeveloperConsole",
]);
export type Module = z.infer<typeof ModuleSchema>;

export const PermissionSchema = z.object({
  module: ModuleSchema,
  actions: z.array(PermissionActionSchema),
});
export type Permission = z.infer<typeof PermissionSchema>;

export const RoleSchema = BaseEntitySchema.extend({
  name: z.string(),
  description: z.string().optional(),
  isSystemDefault: z.boolean().default(false), // e.g. "Director General" cannot be deleted
  permissions: z.array(PermissionSchema),
});
export type Role = z.infer<typeof RoleSchema>;

export const UserAssignmentSchema = z.object({
  regionIds: z.array(z.string()).default([]),
  sectorIds: z.array(z.string()).default([]),
  projectIds: z.array(z.string()).default([]),
  investorIds: z.array(z.string()).default([]),
});
export type UserAssignment = z.infer<typeof UserAssignmentSchema>;

export const UserProfileSchema = BaseEntitySchema.extend({
  uid: z.string(), // Links to Firebase Auth UID
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  employeeNumber: z.string().optional(),
  phone: z.string().optional(),
  position: z.string().optional(),
  photoUrl: z.string().optional(),
  
  status: UserStatusSchema.default("pending_activation"),
  
  departmentId: z.string().optional(),
  supervisorId: z.string().optional(),
  
  roleIds: z.array(z.string()).default([]),
  
  assignments: UserAssignmentSchema.default({
    regionIds: [],
    sectorIds: [],
    projectIds: [],
    investorIds: [],
  }),
  
  lastLoginAt: z.any().optional(),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;
