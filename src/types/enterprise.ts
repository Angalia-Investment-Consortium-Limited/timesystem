import { z } from "zod";

// Base interface for all enterprise documents
export interface BaseEntity {
  id: string;
  createdAt: number;
  updatedAt: number;
  isDeleted: boolean;
}

// 1. Settings schemas
export const GeneralSettingsSchema = z.object({
  systemName: z.string().min(1, "System name is required"),
  organizationName: z.string().min(1, "Organization name is required"),
  defaultLanguage: z.string(),
  timeZone: z.string(),
  currency: z.string(),
  dateFormat: z.string(),
  numberFormat: z.string(),
  fiscalYear: z.string(),
  country: z.string(),
});
export type GeneralSettings = z.infer<typeof GeneralSettingsSchema> & BaseEntity;

export const AppearanceSettingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
  accentColor: z.string(),
  sidebarStyle: z.enum(["expanded", "collapsed"]),
  density: z.enum(["comfortable", "compact"]),
  landingPage: z.string(),
});
export type AppearanceSettings = z.infer<typeof AppearanceSettingsSchema> & BaseEntity;

export const NotificationSettingsSchema = z.object({
  email: z.boolean(),
  inApp: z.boolean(),
  frequency: z.enum(["realtime", "daily", "weekly"]),
});
export type NotificationSettings = z.infer<typeof NotificationSettingsSchema> & BaseEntity;

export const SecuritySettingsSchema = z.object({
  passwordPolicy: z.string(),
  sessionTimeout: z.number(),
  lockout: z.boolean(),
  maxAttempts: z.number(),
  passwordExpirationDays: z.number(),
});
export type SecuritySettings = z.infer<typeof SecuritySettingsSchema> & BaseEntity;

// Grouped settings object
export type SystemSettings = {
  id: "global"; // Singleton
  general: GeneralSettings;
  appearance: AppearanceSettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
} & BaseEntity;

// 2. Organization Schema
export const OrganizationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  logoUrl: z.string().optional(),
  physicalAddress: z.string().optional(),
  postalAddress: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  tin: z.string().optional(),
  registrationNumber: z.string().optional(),
});
export type Organization = z.infer<typeof OrganizationSchema> & BaseEntity;

// 3. User Profile extensions (We might already have User type, but here's the extended one)
export const UserProfileSchema = z.object({
  uid: z.string(),
  email: z.string(),
  displayName: z.string().optional(),
  photoURL: z.string().optional(),
  phoneNumber: z.string().optional(),
  department: z.string().optional(),
  position: z.string().optional(),
  role: z.string().optional(),
  portal: z.enum(["internal", "investor", "admin"]),
  status: z.enum(["active", "inactive", "suspended"]),
  language: z.string().optional(),
  signatureUrl: z.string().optional(),
  notificationPreferences: NotificationSettingsSchema.optional(),
});
export type UserProfile = z.infer<typeof UserProfileSchema> & BaseEntity;

// 4. Role & Permission Matrix
export const PermissionSchema = z.object({
  code: z.string(),
  module: z.string(),
  action: z.string(),
  description: z.string(),
});
export type Permission = z.infer<typeof PermissionSchema> & BaseEntity;

export const RoleSchema = z.object({
  code: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.enum(["internal", "investor", "system"]),
  permissions: z.array(z.string()), // Array of permission codes
});
export type Role = z.infer<typeof RoleSchema> & BaseEntity;

// 5. Audit Log
export const AuditLogSchema = z.object({
  action: z.string(),
  resource: z.string(),
  resourceId: z.string().optional(),
  user: z.string(),
  createdAt: z.number(),
  ipAddress: z.string().optional(),
  details: z.any().optional(),
});
export type AuditLog = z.infer<typeof AuditLogSchema> & { id: string };

// 6. Notifications
export const PersistentNotificationSchema = z.object({
  userId: z.string(),
  title: z.string(),
  message: z.string(),
  type: z.enum(["info", "success", "warning", "error"]),
  isRead: z.boolean().default(false),
  link: z.string().optional(),
  expiresAt: z.number().optional(),
});
export type PersistentNotification = z.infer<typeof PersistentNotificationSchema> & BaseEntity;

// 7. Dashboard Preferences
export const DashboardPreferenceSchema = z.object({
  userId: z.string(),
  layout: z.object({
    widgets: z.array(z.any()),
    theme: z.string().optional(),
  }).optional(),
  defaultTimeRange: z.string().optional(),
  favoriteWidgets: z.array(z.string()).default([]),
  pinnedReports: z.array(z.string()).default([]),
  pinnedProjects: z.array(z.string()).default([]),
  defaultFilters: z.record(z.string(), z.any()).default({}),
  landingPage: z.string().default("/admin/dashboard"),
});
export type DashboardPreference = z.infer<typeof DashboardPreferenceSchema> & BaseEntity;

// 8. Integrations
export const IntegrationSchema = z.object({
  name: z.string(),
  provider: z.string(),
  status: z.enum(["active", "inactive", "error", "pending"]),
  config: z.record(z.string(), z.any()).default({}),
  lastSync: z.number().optional(),
  syncLogs: z.array(z.string()).optional(),
});
export type Integration = z.infer<typeof IntegrationSchema> & BaseEntity;

// 9. System Health
export const SystemHealthSchema = z.object({
  status: z.enum(["operational", "degraded", "down", "maintenance"]),
  services: z.array(z.object({
    name: z.string(),
    status: z.enum(["operational", "degraded", "down"]),
    latency: z.number(),
    lastChecked: z.number()
  })).default([]),
  activeUsers: z.number().default(0),
  errorRate: z.number().default(0),
  cpuUsage: z.number().default(0),
  memoryUsage: z.number().default(0),
  metrics: z.record(z.string(), z.any()).optional(),
});
export type SystemHealth = z.infer<typeof SystemHealthSchema> & BaseEntity;

// 10. Feature Flags
export const FeatureFlagSchema = z.object({
  key: z.string(),
  name: z.string(),
  description: z.string(),
  isEnabled: z.boolean(),
  environments: z.array(z.string()).default([]),
});
export type FeatureFlag = z.infer<typeof FeatureFlagSchema> & BaseEntity;

// 11. Activity Feed
export const ActivityFeedSchema = z.object({
  userId: z.string(),
  userEmail: z.string().optional(),
  action: z.string(),
  actionType: z.string().optional(),
  description: z.string().optional(),
  entityType: z.string().optional(),
  entityId: z.string().optional(),
  createdAt: z.number().optional(),
  timestamp: z.number(),
  status: z.enum(["success", "info", "warning", "error"]),
  details: z.string().optional(),
});
export type ActivityFeedEntry = z.infer<typeof ActivityFeedSchema> & { id: string };
