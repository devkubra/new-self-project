import { Calendar, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { RecentEnhancement } from "@/types/resource-center";

interface Props {
  enhancements: RecentEnhancement[];
}

export function RecentEnhancementsCard({ enhancements }: Props) {
  const sorted = [...enhancements].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-5">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" />
            <h2 className="text-base font-semibold tracking-tight">Recent enhancements</h2>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Latest updates worth mentioning to clients.
          </p>
        </div>

        {sorted.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No recent enhancements. Check back soon.
          </p>
        ) : (
          <ul className="space-y-4">
            {sorted.map((e, i) => (
              <li key={i} className="space-y-1">
                <Badge variant="warn" className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {formatDate(e.date)}
                </Badge>
                <p className="font-medium leading-snug">{e.title}</p>
                <p className="text-sm text-muted-foreground">{e.description}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
