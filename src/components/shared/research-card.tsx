import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { Research } from "@/types/schemas";

const RATING_VARIANT = {
  Buy: "accent",
  Hold: "warn",
  Reduce: "danger",
} as const;

export function ResearchCard({ research }: { research: Research }) {
  const navigate = useNavigate();
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/research/${research.id}`)}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/research/${research.id}`)}
      className="cursor-pointer transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <CardContent className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="muted">{research.product}</Badge>
          <Badge variant={RATING_VARIANT[research.rating]}>{research.rating}</Badge>
        </div>
        <p className="font-medium leading-snug">{research.title}</p>
        <p className="line-clamp-2 text-sm text-muted-foreground">{research.summary}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{research.analystName}</span>
          <span>{formatDate(research.publishedAt)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
