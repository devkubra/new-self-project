import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Mic, PhoneCall, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PreCallBriefSheet } from "@/components/shared/pre-call-brief-sheet";
import { ObjectionCoachDialog } from "@/components/shared/objection-coach-dialog";
import { EngagementBadge } from "@/components/shared/engagement-badge";
import { api } from "@/lib/api";
import { formatDate, formatINR, formatRelative } from "@/lib/utils";

const RISK_VARIANT = {
  Conservative: "muted",
  Moderate: "warn",
  Aggressive: "danger",
} as const;

const TYPE_VARIANT = {
  call: "default",
  share: "accent",
  meeting: "warn",
  note: "muted",
} as const;

export function ClientDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: clients = [] } = useQuery({ queryKey: ["clients"], queryFn: api.clients });
  const { data: research = [] } = useQuery({ queryKey: ["research"], queryFn: api.research });
  const client = clients.find((c) => c.id === id);

  if (clients.length === 0) return null;
  if (!client) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <p>Client not found.</p>
        <Button onClick={() => navigate("/clients")} variant="outline" className="mt-3">
          Back to clients
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-24">
      <button
        type="button"
        onClick={() => navigate("/clients")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Clients
      </button>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-lg font-medium text-brand-700">
            {client.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{client.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge variant={RISK_VARIANT[client.riskProfile]}>{client.riskProfile}</Badge>
              <span>Engagement {client.engagementScore}</span>
              <span>·</span>
              <span>Last contact {formatRelative(client.lastContact)}</span>
            </div>
          </div>
        </div>
      </header>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="shared">Shared research</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardContent className="space-y-2 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Next action
              </p>
              <p className="text-base font-medium">{client.nextAction}</p>
              <p className="text-sm text-muted-foreground">{client.notes}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Instrument</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead className="text-right">Allocation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {client.holdingsSnapshot.map((h) => (
                    <TableRow key={h.instrument}>
                      <TableCell className="font-medium">{h.instrument}</TableCell>
                      <TableCell className="text-right">{formatINR(h.value)}</TableCell>
                      <TableCell className="text-right">{h.allocation}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-3">
          {client.timeline.map((t, i) => (
            <Card key={i}>
              <CardContent className="flex items-start gap-3 p-4">
                <Badge variant={TYPE_VARIANT[t.type]}>{t.type}</Badge>
                <div className="flex-1">
                  <p className="text-sm">{t.summary}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(t.at)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="shared">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Research</TableHead>
                    <TableHead>Shared</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {client.sharedResearch.map((s) => {
                    const r = research.find((x) => x.id === s.researchId);
                    return (
                      <TableRow key={s.researchId}>
                        <TableCell className="font-medium">{r?.title ?? s.researchId}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatRelative(s.sharedAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <EngagementBadge opened={s.opened} />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="space-y-3">
          <Card>
            <CardContent className="space-y-3 p-5">
              <p className="text-sm text-muted-foreground">{client.notes}</p>
              <Separator />
              <Textarea placeholder="Add a note about this conversation…" rows={4} />
              <div className="flex flex-wrap gap-2">
                <Button>Save note</Button>
                <Button variant="outline" onClick={() => toast("Voice note recording (mock)")}>
                  <Mic className="h-4 w-4" /> Voice note
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="fixed inset-x-0 bottom-16 z-10 border-t bg-background/95 px-4 py-3 backdrop-blur lg:bottom-0 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2">
          <Button onClick={() => toast.success("Call logged")}>
            <PhoneCall className="h-4 w-4" /> Log call
          </Button>
          <PreCallBriefSheet client={client} />
          <ObjectionCoachDialog />
          <Button variant="outline" onClick={() => navigate("/research")}>
            <Share2 className="h-4 w-4" /> Share research
          </Button>
        </div>
      </div>
    </div>
  );
}
