import { Badge } from "@/components/ui/badge";
import type { Role } from "@/types/schemas";

const ROLE_LABEL: Record<Role, string> = {
  sales: "Sales",
  rm: "Relationship Manager",
  partner: "Partner",
};

const ROLE_VARIANT: Record<Role, "default" | "accent" | "warn"> = {
  sales: "accent",
  rm: "default",
  partner: "warn",
};

export function RoleBadge({ role }: { role: Role }) {
  return <Badge variant={ROLE_VARIANT[role]}>{ROLE_LABEL[role]}</Badge>;
}
