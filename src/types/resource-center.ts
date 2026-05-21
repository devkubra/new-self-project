import { z } from "zod";

export const FileTypeSchema = z.enum(["pdf", "xlsx", "pptx", "video"]);
export type FileType = z.infer<typeof FileTypeSchema>;

export const ResourceFileSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: FileTypeSchema,
  url: z.string().url(),
  size: z.string().optional(),
  duration: z.string().optional(),
  uploadedAt: z.string(),
  tags: z.array(z.string()),
});
export type ResourceFile = z.infer<typeof ResourceFileSchema>;

export const RecentEnhancementSchema = z.object({
  date: z.string(),
  title: z.string(),
  description: z.string(),
});
export type RecentEnhancement = z.infer<typeof RecentEnhancementSchema>;

export const ResourceCategoryTypeSchema = z.enum(["wealth-creator", "wealth-preserver"]);
export type ResourceCategoryType = z.infer<typeof ResourceCategoryTypeSchema>;

export const ResourceCategorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  type: ResourceCategoryTypeSchema,
  subType: z.string().optional(),
  icon: z.string(),
  description: z.string(),
  clientProfile: z.string(),
  minTicket: z.string(),
  riskLevel: z.string(),
  files: z.array(ResourceFileSchema),
  talkingPoints: z.array(z.string()),
  recentEnhancements: z.array(RecentEnhancementSchema),
});
export type ResourceCategory = z.infer<typeof ResourceCategorySchema>;
