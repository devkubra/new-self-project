import { Badge } from "@/components/ui/badge";

export function EngagementBadge({ opened }: { opened: boolean }) {
  return (
    <Badge variant={opened ? "accent" : "muted"}>{opened ? "Opened" : "Not opened"}</Badge>
  );
}
