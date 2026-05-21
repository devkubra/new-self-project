import type { LucideIcon } from "lucide-react";
import {
  Home,
  FileText,
  LayoutGrid,
  Users,
  Video,
  CalendarDays,
  TrendingUp,
  Wallet,
  UserCircle,
} from "lucide-react";
import type { Role } from "@/types/schemas";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  roles: Role[];
  mobile?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/home", label: "Home", icon: Home, roles: ["sales", "rm", "partner"], mobile: true },
  {
    to: "/research",
    label: "Research",
    icon: FileText,
    roles: ["sales", "rm", "partner"],
    mobile: true,
  },
  {
    to: "/resource-center",
    label: "Resource Center",
    icon: LayoutGrid,
    roles: ["sales", "rm", "partner"],
    mobile: true,
  },
  { to: "/clients", label: "Clients", icon: Users, roles: ["sales", "rm"], mobile: true },
  { to: "/webinars", label: "Webinars", icon: Video, roles: ["sales", "rm", "partner"] },
  { to: "/meetings", label: "Meetings", icon: CalendarDays, roles: ["sales", "rm", "partner"] },
  { to: "/partner", label: "Partner Dashboard", icon: TrendingUp, roles: ["partner"] },
  { to: "/partner/commission", label: "Commissions", icon: Wallet, roles: ["partner"] },
  {
    to: "/account",
    label: "Account",
    icon: UserCircle,
    roles: ["sales", "rm", "partner"],
    mobile: true,
  },
];
