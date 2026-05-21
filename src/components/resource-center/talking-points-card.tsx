import { Copy, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { buildTalkingPointsText, copyAndToast } from "./share-helper";

interface Props {
  categoryName: string;
  points: string[];
}

export function TalkingPointsCard({ categoryName, points }: Props) {
  function handleCopy() {
    copyAndToast(buildTalkingPointsText(categoryName, points));
  }

  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-brand" />
              <h2 className="text-base font-semibold tracking-tight">Key talking points</h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Use these when pitching {categoryName} to clients.
            </p>
          </div>
          {points.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <Copy className="h-3.5 w-3.5" /> Copy all
            </Button>
          )}
        </div>

        {points.length === 0 ? (
          <p className="text-sm text-muted-foreground">No talking points added yet.</p>
        ) : (
          <ol className="space-y-3">
            {points.map((p, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
