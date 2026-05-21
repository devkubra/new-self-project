import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { KPICard } from "@/components/shared/kpi-card";
import { api } from "@/lib/api";
import { formatINR } from "@/lib/utils";

export function PartnerDashboardPage() {
  const navigate = useNavigate();
  const { data: team = [] } = useQuery({ queryKey: ["team"], queryFn: api.team });
  const { data: commissions = [] } = useQuery({
    queryKey: ["commissions"],
    queryFn: api.commissions,
  });
  const { data: aum = [] } = useQuery({ queryKey: ["aum"], queryFn: api.aum });
  const { data: clients = [] } = useQuery({ queryKey: ["clients"], queryFn: api.clients });

  const accrued = commissions.reduce((acc, c) => acc + c.accrued, 0);
  const paid = commissions.reduce((acc, c) => acc + c.paid, 0);
  const pending = commissions.reduce((acc, c) => acc + c.pending, 0);
  const atRisk = clients.filter((c) => c.engagementScore < 60);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Partner dashboard</h1>
        <p className="text-sm text-muted-foreground">
          AUM, team performance, and commission health at a glance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard label="Total AUM" value="₹2,110 Cr" trend={4.2} hint="vs. last month" />
        <KPICard label="Accrued" value={formatINR(accrued)} hint="Q4 FY26" />
        <KPICard label="Paid" value={formatINR(paid)} hint="Q4 FY26" />
        <KPICard label="Pending" value={formatINR(pending)} hint="Q4 FY26" />
      </div>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold tracking-tight">AUM trend</h2>
            <Badge variant="muted">Last 6 months</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={aum} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `₹${v}Cr`} />
                <Tooltip
                  contentStyle={{
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`₹${v} Cr`, "AUM"]}
                />
                <Line
                  type="monotone"
                  dataKey="aum"
                  stroke="#CC4A48"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#CC4A48" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="flex items-center justify-between border-b p-5">
            <h2 className="text-base font-semibold tracking-tight">Team leaderboard</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate("/partner/commission")}>
              View commissions <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Calls</TableHead>
                <TableHead>Clients</TableHead>
                <TableHead className="w-[200px]">Engagement</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {team.map((m) => (
                <TableRow key={m.rmId}>
                  <TableCell>
                    <Badge variant={m.rank === 1 ? "accent" : "muted"}>#{m.rank}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{m.name}</TableCell>
                  <TableCell>{m.callsToday}</TableCell>
                  <TableCell>{m.clientCount}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Progress value={m.engagementScore} className="w-24" />
                      <span className="text-sm font-medium">{m.engagementScore}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warn" />
            <h2 className="text-base font-semibold tracking-tight">Churn radar</h2>
            <Badge variant="warn">{atRisk.length} at risk</Badge>
          </div>
          {atRisk.length === 0 ? (
            <p className="text-sm text-muted-foreground">No clients flagged this week.</p>
          ) : (
            <ul className="divide-y">
              {atRisk.map((c) => (
                <li key={c.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Engagement {c.engagementScore} · {c.nextAction}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate(`/clients/${c.id}`)}>
                    Open
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
