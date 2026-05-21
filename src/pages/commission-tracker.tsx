import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

const STATUS_VARIANT = {
  Paid: "accent",
  Partial: "warn",
  Pending: "danger",
} as const;

export function CommissionTrackerPage() {
  const { data: commissions = [] } = useQuery({
    queryKey: ["commissions"],
    queryFn: api.commissions,
  });
  const [period, setPeriod] = useState("Q4 FY26");

  const filtered = commissions.filter((c) => c.period === period);
  const accrued = filtered.reduce((acc, c) => acc + c.accrued, 0);
  const paid = filtered.reduce((acc, c) => acc + c.paid, 0);
  const pending = filtered.reduce((acc, c) => acc + c.pending, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Commission tracker</h1>
          <p className="text-sm text-muted-foreground">Accrued, paid and pending by product.</p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Q4 FY26">Q4 FY26</SelectItem>
            <SelectItem value="Q3 FY26">Q3 FY26</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <KPICard label="Accrued" value={formatINR(accrued)} />
        <KPICard label="Paid" value={formatINR(paid)} trend={2.1} />
        <KPICard label="Pending" value={formatINR(pending)} />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Clients</TableHead>
                <TableHead className="text-right">Accrued</TableHead>
                <TableHead className="text-right">Paid</TableHead>
                <TableHead className="text-right">Pending</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.product}>
                  <TableCell className="font-medium">{c.product}</TableCell>
                  <TableCell>{c.clientCount}</TableCell>
                  <TableCell className="text-right">{formatINR(c.accrued)}</TableCell>
                  <TableCell className="text-right">{formatINR(c.paid)}</TableCell>
                  <TableCell className="text-right">{formatINR(c.pending)}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[c.status]}>{c.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    No commissions for this period.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
