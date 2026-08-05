export * from "./base";
export * from "./monitoring";
export * from "./project";
export * from "./masterData";
export * from "./investor";
export * from "./document";
export * from "./activity";

// Explicit exports from enterprise to resolve duplicate symbols
export {
  GeneralSettingsSchema,
  GeneralSettings,
  AppearanceSettingsSchema,
  AppearanceSettings,
  NotificationSettingsSchema,
  NotificationSettings,
  SecuritySettingsSchema,
  SecuritySettings,
  SystemSettings,
  OrganizationSchema,
  Organization,
  AuditLogSchema,
  AuditLog,
  PersistentNotificationSchema,
  PersistentNotification,
  DashboardPreferenceSchema,
  DashboardPreference,
  IntegrationSchema,
  Integration,
  SystemHealthSchema,
  SystemHealth,
  FeatureFlagSchema,
  FeatureFlag,
  ActivityFeedSchema,
  ActivityFeedEntry
} from "./enterprise";

// Explicit exports from identity to resolve duplicate symbols
export {
  UserStatusSchema,
  UserStatus,
  DepartmentSchema,
  Department,
  PermissionActionSchema,
  PermissionAction,
  ModuleSchema,
  Module,
  PermissionSchema,
  Permission,
  RoleSchema,
  Role,
  UserAssignmentSchema,
  UserAssignment,
  UserProfileSchema,
  UserProfile
} from "./identity";
