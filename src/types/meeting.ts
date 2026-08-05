import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const MeetingStatusSchema = z.enum(["scheduled", "in_progress", "completed", "cancelled"]);
export type MeetingStatus = z.infer<typeof MeetingStatusSchema>;

export const AttendeeSchema = z.object({
  userId: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.enum(["organizer", "required", "optional", "guest"]),
  status: z.enum(["accepted", "declined", "tentative", "pending"]).default("pending"),
});
export type Attendee = z.infer<typeof AttendeeSchema>;

export const MeetingSchema = BaseEntitySchema.extend({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  
  startTime: z.any(),
  endTime: z.any(),
  
  location: z.string().optional(),
  virtualLink: z.string().url().optional(),
  
  organizerId: z.string(),
  attendees: z.array(AttendeeSchema).default([]),
  
  status: MeetingStatusSchema.default("scheduled"),
  
  relatedProjectId: z.string().optional(),
  relatedInvestorId: z.string().optional(),
  
  documents: z.array(z.object({
    id: z.string(),
    name: z.string(),
    url: z.string(),
  })).default([]),
});
export type Meeting = z.infer<typeof MeetingSchema>;

export const MeetingMinuteSchema = BaseEntitySchema.extend({
  meetingId: z.string(),
  content: z.string(), // Rich text
  recordedBy: z.string(),
  actionItems: z.array(z.string()).default([]), // List of task IDs generated from this meeting
});
export type MeetingMinute = z.infer<typeof MeetingMinuteSchema>;
