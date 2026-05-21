import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  ChevronRight,
  FileText,
  MessageSquare,
  Mic,
  PhoneCall,
  Share2,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KPICard } from "@/components/shared/kpi-card";
import { api } from "@/lib/api";
import { useSession } from "@/store/session";
import { formatDate, formatINR, formatRelative } from "@/lib/utils";

export function HomePage() {
  const role = useSession((s) => s.activeRole);
  if (role === "sales") return <SalesHome />;
  if (role === "rm") return <RMHome />;
  if (role === "partner") return <PartnerHome />;
  return null;
}

function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      {action}
    </div>
  );
}

function SalesHome() {
  const navigate = useNavigate();
  const { data: research = [] } = useQuery({ queryKey: ["research"], queryFn: api.research });

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Good morning, Aarav</p>
        <h1 className="text-2xl font-semibold tracking-tight">Today's focus — Sales</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <KPICard label="Open Leads" value="24" trend={8} hint="+2 this week" />
        <KPICard label="Calls today" value="6 / 10" hint="4 remaining" />
        <KPICard label="Shares opened" value="71%" trend={4} hint="vs. last week" />
      </div>

      <section>
        <SectionHeader
          title="Top content to share today"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("/research")}>
              Browse all <ChevronRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {research.slice(0, 3).map((r) => (
            <Card
              key={r.id}
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => navigate(`/research/${r.id}`)}
            >
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <Badge variant="muted">{r.product}</Badge>
                  <Badge
                    variant={
                      r.rating === "Buy" ? "accent" : r.rating === "Reduce" ? "danger" : "warn"
                    }
                  >
                    {r.rating}
                  </Badge>
                </div>
                <p className="font-medium leading-snug">{r.title}</p>
                <p className="line-clamp-2 text-sm text-muted-foreground">{r.summary}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{r.analystName}</span>
                  <span>{formatDate(r.publishedAt)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Quick actions" />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => navigate("/research")}>
            <FileText className="h-4 w-4" /> Find research to share
          </Button>
          <Button variant="outline" onClick={() => navigate("/resource-center")}>
            <Share2 className="h-4 w-4" /> Product playbooks
          </Button>
          <Button variant="outline" onClick={() => navigate("/clients")}>
            <Users className="h-4 w-4" /> View leads
          </Button>
        </div>
      </section>
    </div>
  );
}

function RMHome() {
  const navigate = useNavigate();
  const { data: clients = [] } = useQuery({ queryKey: ["clients"], queryFn: api.clients });

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Welcome, Priya</p>
        <h1 className="text-2xl font-semibold tracking-tight">Follow-up queue</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <KPICard label="Clients" value={`${clients.length}`} hint="active book" />
        <KPICard label="Calls today" value="14 / 18" trend={12} />
        <KPICard label="Avg engagement" value="76" trend={-3} />
      </div>

      <section>
        <SectionHeader
          title="Engagement alerts"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("/clients")}>
              All clients <ChevronRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="space-y-2">
          {clients.slice(0, 3).map((c) => (
            <Card
              key={c.id}
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => navigate(`/clients/${c.id}`)}
            >
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-medium text-brand-700">
                    {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-medium">{c.name}</p>
                      <Badge
                        variant={
                          c.riskProfile === "Aggressive"
                            ? "danger"
                            : c.riskProfile === "Conservative"
                              ? "muted"
                              : "warn"
                        }
                      >
                        {c.riskProfile}
                      </Badge>
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {c.nextAction} · last contact {formatRelative(c.lastContact)}
                    </p>
                  </div>
                </div>
                <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Quick actions" />
        <div className="flex flex-wrap gap-2">
          <Button>
            <PhoneCall className="h-4 w-4" /> Log call
          </Button>
          <Button variant="outline">
            <Mic className="h-4 w-4" /> Voice note
          </Button>
          <Button variant="outline">
            <MessageSquare className="h-4 w-4" /> Pre-call brief
          </Button>
          <Button variant="outline" onClick={() => navigate("/research")}>
            <Share2 className="h-4 w-4" /> Share research
          </Button>
        </div>
      </section>
    </div>
  );
}

function PartnerHome() {
  const navigate = useNavigate();
  const { data: team = [] } = useQuery({ queryKey: ["team"], queryFn: api.team });
  const { data: commissions = [] } = useQuery({
    queryKey: ["commissions"],
    queryFn: api.commissions,
  });
  const pending = commissions.reduce((acc, c) => acc + c.pending, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back, Rohan</p>
          <h1 className="text-2xl font-semibold tracking-tight">Partner overview</h1>
        </div>
        <Button onClick={() => navigate("/partner")}>
          Open dashboard <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard label="Total AUM" value="₹2,110 Cr" trend={4.2} hint="vs. last month" />
        <KPICard label="Active clients" value="412" trend={1.8} />
        <KPICard label="Team calls today" value="40" trend={6} />
        <KPICard label="Pending commission" value={formatINR(pending)} hint="Q4 FY26" />
      </div>

      <section>
        <SectionHeader
          title="Team leaderboard"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("/partner")}>
              View team <ChevronRight className="h-4 w-4" />
            </Button>
          }
        />
        <Card>
          <CardContent className="p-0">
            <ul className="divide-y">
              {team.map((m) => (
                <li
                  key={m.rmId}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant={m.rank === 1 ? "accent" : "muted"}>#{m.rank}</Badge>
                    <span className="font-medium">{m.name}</span>
                  </div>
                  <div className="flex gap-6 text-xs text-muted-foreground">
                    <span>{m.callsToday} calls</span>
                    <span>{m.clientCount} clients</span>
                    <span className="font-medium text-foreground">{m.engagementScore} score</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section>
        <SectionHeader title="Activity feed" />
        <Card>
          <CardContent className="space-y-3 p-5">
            <FeedItem
              icon={<Bell className="h-4 w-4 text-warn" />}
              text="Vikrant Singh viewed PMS pitch deck — Priya recommended to call"
              when="12m ago"
            />
            <FeedItem
              icon={<Share2 className="h-4 w-4 text-brand" />}
              text="Reliance research shared with 8 clients — 6 opened"
              when="1h ago"
            />
            <FeedItem
              icon={<Users className="h-4 w-4 text-accent" />}
              text="Karthik onboarded 2 new clients this morning"
              when="3h ago"
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function FeedItem({ icon, text, when }: { icon: React.ReactNode; text: string; when: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded bg-muted">{icon}</div>
      <div className="flex-1 text-sm">
        <p>{text}</p>
        <p className="text-xs text-muted-foreground">{when}</p>
      </div>
    </div>
  );
}
