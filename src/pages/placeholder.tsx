import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench } from "lucide-react";

interface PlaceholderProps {
  title: string;
  description: string;
}

export function Placeholder({ title, description }: PlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardContent className="space-y-3 p-8">
          <Badge variant="muted">
            <Wrench className="mr-1 h-3 w-3" /> In progress
          </Badge>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
          <p className="text-sm text-muted-foreground">
            This screen is part of the larger build queue. The app shell, role-based nav, and the
            three role-adaptive Home variants are wired up. Other screens come next per the
            implementation order in <code>plan.md</code>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
