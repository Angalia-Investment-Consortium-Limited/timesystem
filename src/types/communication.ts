import { z } from "zod";
import { BaseEntitySchema, BaseEntity } from "./base";

export const CommunicationTypeSchema = z.enum([
  "announcement",
  "circular",
  "notice",
  "newsletter",
  "policy_update",
  "compliance_reminder",
  "meeting_invitation",
  "event_invitation",
  "monitoring_notification",
  "system_notification",
]);
export type CommunicationType = z.infer<typeof CommunicationTypeSchema>;

export const AudienceTargetSchema = z.object({
  investorIds: z.array(z.string()).optional(),
  countries: z.array(z.string()).optional(),
  regions: z.array(z.string()).optional(),
  districts: z.array(z.string()).optional(),
  sectors: z.array(z.string()).optional(),
  investmentTypes: z.array(z.string()).optional(),
  projectStatuses: z.array(z.string()).optional(),
  investmentSizeRanges: z.array(z.string()).optional(),
  investorCategories: z.array(z.string()).optional(),
});
export type AudienceTarget = z.infer<typeof AudienceTargetSchema>;

export const MessageSchema = BaseEntitySchema.extend({
  title: z.string(),
  content: z.string(), // Rich text or markdown
  type: CommunicationTypeSchema,
  senderId: z.string(),
  targetAudience: AudienceTargetSchema.optional(),
  recipientIds: z.array(z.string()).optional(), // Resolved list of investor user IDs
  status: z.enum(["draft", "scheduled", "sent"]),
  scheduledFor: z.any().optional(),
  expiresAt: z.any().optional(),
  attachments: z.array(z.object({
    id: z.string(),
    name: z.string(),
    url: z.string(),
    size: z.number().optional(),
  })).optional(),
});
export type Message = z.infer<typeof MessageSchema>;

export const MessageTemplateSchema = BaseEntitySchema.extend({
  name: z.string(),
  description: z.string().optional(),
  type: CommunicationTypeSchema,
  titleTemplate: z.string(),
  contentTemplate: z.string(),
  variables: z.array(z.string()).optional(),
});
export type MessageTemplate = z.infer<typeof MessageTemplateSchema>;

export const InvestorMessageSchema = BaseEntitySchema.extend({
  messageId: z.string(),
  investorId: z.string(),
  isRead: z.boolean().default(false),
  isArchived: z.boolean().default(false),
  readAt: z.any().optional(),
});
export type InvestorMessage = z.infer<typeof InvestorMessageSchema>;
