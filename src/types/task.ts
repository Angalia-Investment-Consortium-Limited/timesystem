import { z } from "zod";
import { BaseEntitySchema } from "./base";

export const TaskPrioritySchema = z.enum(["low", "medium", "high", "urgent"]);
export type TaskPriority = z.infer<typeof TaskPrioritySchema>;

export const TaskStatusSchema = z.enum(["todo", "in_progress", "in_review", "completed", "cancelled"]);
export type TaskStatus = z.infer<typeof TaskStatusSchema>;

export const TaskSchema = BaseEntitySchema.extend({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  
  priority: TaskPrioritySchema.default("medium"),
  status: TaskStatusSchema.default("todo"),
  progress: z.number().min(0).max(100).default(0),
  
  dueDate: z.any().optional(),
  
  assigneeId: z.string().optional(),
  reporterId: z.string(),
  
  relatedProjectId: z.string().optional(),
  relatedInvestorId: z.string().optional(),
  
  origin: z.enum(["monitoring", "risks", "compliance", "meetings", "reports", "messages", "manual"]).default("manual"),
  
  attachments: z.array(z.object({
    id: z.string(),
    name: z.string(),
    url: z.string(),
  })).default([]),
});
export type Task = z.infer<typeof TaskSchema>;

export const TaskCommentSchema = BaseEntitySchema.extend({
  taskId: z.string(),
  userId: z.string(),
  content: z.string(),
  attachments: z.array(z.object({
    id: z.string(),
    name: z.string(),
    url: z.string(),
  })).default([]),
});
export type TaskComment = z.infer<typeof TaskCommentSchema>;
