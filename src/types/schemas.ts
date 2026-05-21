import { z } from "zod";

export const RoleSchema = z.enum(["sales", "rm", "partner"]);
export type Role = z.infer<typeof RoleSchema>;

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: RoleSchema,
  avatar: z.string().optional(),
  sebiReg: z.string().optional(),
});
export type User = z.infer<typeof UserSchema>;

export const ResearchRatingSchema = z.enum(["Buy", "Hold", "Reduce"]);
export const ProductTagSchema = z.enum([
  "Stocks",
  "MF",
  "PMS/AIF",
  "Commodities",
  "IPO",
  "NFO",
  "Others",
]);

export const ResearchSchema = z.object({
  id: z.string(),
  title: z.string(),
  product: ProductTagSchema,
  sector: z.string(),
  rating: ResearchRatingSchema,
  priceTarget: z.number().optional(),
  summary: z.string(),
  bullets: z.array(z.string()),
  publishedAt: z.string(),
  analystId: z.string(),
  analystName: z.string(),
  version: z.string(),
  riskFactors: z.array(z.string()),
  disclosures: z.string(),
});
export type Research = z.infer<typeof ResearchSchema>;

export const RiskProfileSchema = z.enum(["Conservative", "Moderate", "Aggressive"]);

export const ClientSchema = z.object({
  id: z.string(),
  name: z.string(),
  riskProfile: RiskProfileSchema,
  lastContact: z.string(),
  nextAction: z.string(),
  engagementScore: z.number(),
  notes: z.string(),
  holdingsSnapshot: z.array(
    z.object({ instrument: z.string(), value: z.number(), allocation: z.number() }),
  ),
  timeline: z.array(
    z.object({
      at: z.string(),
      type: z.enum(["call", "share", "meeting", "note"]),
      summary: z.string(),
    }),
  ),
  sharedResearch: z.array(
    z.object({ researchId: z.string(), sharedAt: z.string(), opened: z.boolean() }),
  ),
});
export type Client = z.infer<typeof ClientSchema>;

export const WebinarSchema = z.object({
  id: z.string(),
  title: z.string(),
  date: z.string(),
  durationMin: z.number(),
  product: ProductTagSchema,
  replayUrl: z.string().optional(),
  upcoming: z.boolean(),
});
export type Webinar = z.infer<typeof WebinarSchema>;

export const MeetingSchema = z.object({
  id: z.string(),
  clientId: z.string(),
  analyst: z.string(),
  bookedAt: z.string(),
  notes: z.string(),
});
export type Meeting = z.infer<typeof MeetingSchema>;

export const CommissionSchema = z.object({
  product: z.string(),
  clientCount: z.number(),
  period: z.string(),
  accrued: z.number(),
  paid: z.number(),
  pending: z.number(),
  status: z.enum(["Paid", "Partial", "Pending"]),
});
export type Commission = z.infer<typeof CommissionSchema>;

export const TeamMemberSchema = z.object({
  rmId: z.string(),
  name: z.string(),
  callsToday: z.number(),
  clientCount: z.number(),
  engagementScore: z.number(),
  rank: z.number(),
});
export type TeamMember = z.infer<typeof TeamMemberSchema>;
