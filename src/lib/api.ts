import { z } from "zod";
import usersJson from "@/data/users.json";
import researchJson from "@/data/research.json";
import clientsJson from "@/data/clients.json";
import webinarsJson from "@/data/webinars.json";
import meetingsJson from "@/data/meetings.json";
import commissionsJson from "@/data/commissions.json";
import teamJson from "@/data/team.json";
import aumJson from "@/data/aum.json";
import resourceCenterJson from "@/data/resource-center.json";
import {
  UserSchema,
  ResearchSchema,
  ClientSchema,
  WebinarSchema,
  MeetingSchema,
  CommissionSchema,
  TeamMemberSchema,
  type Research,
  type Client,
  type User,
  type Webinar,
  type Meeting,
  type Commission,
  type TeamMember,
} from "@/types/schemas";
import {
  ResourceCategorySchema,
  type ResourceCategory,
} from "@/types/resource-center";

const AumPointSchema = z.object({ month: z.string(), aum: z.number() });
export type AumPoint = z.infer<typeof AumPointSchema>;

async function parseList<T>(schema: z.ZodType<T>, data: unknown, delayMs = 50): Promise<T[]> {
  await new Promise((r) => setTimeout(r, delayMs));
  return z.array(schema).parse(data);
}

export const api = {
  users: () => parseList<User>(UserSchema, usersJson),
  research: () => parseList<Research>(ResearchSchema, researchJson),
  clients: () => parseList<Client>(ClientSchema, clientsJson),
  webinars: () => parseList<Webinar>(WebinarSchema, webinarsJson),
  meetings: () => parseList<Meeting>(MeetingSchema, meetingsJson),
  commissions: () => parseList<Commission>(CommissionSchema, commissionsJson),
  team: () => parseList<TeamMember>(TeamMemberSchema, teamJson),
  aum: () => parseList<AumPoint>(AumPointSchema, aumJson),
  resourceCategories: () =>
    parseList<ResourceCategory>(ResourceCategorySchema, resourceCenterJson.categories, 800),
};
