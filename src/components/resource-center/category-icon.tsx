import {
  Activity,
  BadgeCheck,
  Banknote,
  BarChart2,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  CreditCard,
  Coins,
  Globe2,
  Grid3x3,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LineChart,
  Link2,
  PiggyBank,
  Repeat,
  Rocket,
  Shield,
  Sigma,
  TrendingUp,
  Umbrella,
  Wallet,
  Wheat,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  BadgeCheck,
  Banknote,
  BarChart2,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  CreditCard,
  Coins,
  Globe2,
  Grid3x3,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LineChart,
  Link2,
  PiggyBank,
  Repeat,
  Rocket,
  Shield,
  Sigma,
  TrendingUp,
  Umbrella,
  Wallet,
  Wheat,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? TrendingUp;
  return <Icon className={className} aria-hidden />;
}
