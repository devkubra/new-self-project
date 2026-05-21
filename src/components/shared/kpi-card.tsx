import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string;
  trend?: number;
  hint?: string;
}

export function KPICard({ label, value, trend, hint }: KPICardProps) {
  const direction = trend === undefined ? "flat" : trend > 0 ? "up" : trend < 0 ? "down" : "flat";
  return (
    <Card>
      <CardContent className="space-y-2 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="flex items-end justify-between gap-2">
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
          {trend !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium",
                direction === "up" && "text-accent",
                direction === "down" && "text-danger",
                direction === "flat" && "text-muted-foreground",
              )}
            >
              {direction === "up" ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : direction === "down" ? (
                <ArrowDownRight className="h-3.5 w-3.5" />
              ) : (
                <Minus className="h-3.5 w-3.5" />
              )}
              {Math.abs(trend)}%
            </span>
          )}
        </div>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}
