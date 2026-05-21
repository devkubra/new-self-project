import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Client } from "@/types/schemas";
import { formatRelative } from "@/lib/utils";

interface Props {
  client: Client;
  trigger?: React.ReactNode;
}

export function PreCallBriefSheet({ client, trigger }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  function start(o: boolean) {
    setOpen(o);
    if (o && !ready) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setReady(true);
      }, 900);
    }
  }

  const bullets = [
    `${client.name} is a ${client.riskProfile} investor with engagement score ${client.engagementScore}.`,
    `Last contact ${formatRelative(client.lastContact)} — next action: ${client.nextAction}.`,
    `Top holding: ${client.holdingsSnapshot[0]?.instrument ?? "n/a"} (${client.holdingsSnapshot[0]?.allocation ?? 0}% of book).`,
    `Recently shared research ${client.sharedResearch.slice(0, 2).map((s) => (s.opened ? "✓" : "✗")).join(" ")}.`,
    "Suggested opener: anchor on the most recent open + next action — keep call under 7 min.",
  ];

  return (
    <Sheet open={open} onOpenChange={start}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button variant="outline">
            <Sparkles className="h-4 w-4" /> Pre-call brief
          </Button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" /> Pre-call brief
          </SheetTitle>
          <Badge variant="muted" className="w-fit">
            AI mock · static demo
          </Badge>
        </SheetHeader>
        <Separator className="my-4" />
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Generating brief…
          </div>
        ) : (
          <ol className="space-y-3 text-sm">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-medium text-brand-700">
                  {i + 1}
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ol>
        )}
      </SheetContent>
    </Sheet>
  );
}
