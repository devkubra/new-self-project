import { ShieldAlert } from "lucide-react";

export function ComplianceBanner() {
  return (
    <div className="flex items-start gap-3 rounded-md border border-warn/40 bg-warn/10 p-3 text-sm">
      <ShieldAlert className="mt-0.5 h-4 w-4 text-warn" aria-hidden />
      <div>
        <p className="font-medium text-foreground">
          Investments in securities markets are subject to market risks.
        </p>
        <p className="text-muted-foreground">
          Read all related documents carefully before investing. Past performance is not indicative
          of future returns. SEBI Registered Research Analyst — INH000012345.
        </p>
      </div>
    </div>
  );
}
