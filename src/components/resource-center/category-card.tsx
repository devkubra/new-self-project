import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CategoryIcon } from "./category-icon";
import { cn } from "@/lib/utils";
import type { ResourceCategory } from "@/types/resource-center";

interface InfoCell {
  key: string;
  value: string;
}

interface CategoryCardProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  badge: string;
  badgeVariant?: "creator" | "preserver";
  riskLevel: number; // 0–5
  riskLabel: string;
  infoCells: InfoCell[];
  fileCount: number;
  fileBreakdown?: string;
  onView?: () => void;
}

export function CategoryCard({
  icon,
  title,
  subtitle,
  badge,
  badgeVariant = "creator",
  riskLevel,
  riskLabel,
  infoCells,
  fileCount,
  fileBreakdown,
  onView,
}: CategoryCardProps) {
  const segments = useMemo(() => Array.from({ length: 5 }, (_, i) => i < riskLevel), [riskLevel]);

  return (
    <div className="flex h-full flex-col gap-5 rounded-[14px] border border-zinc-100 bg-white p-[22px] transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
          {icon ?? <CategoryIcon name="TrendingUp" className="h-[22px] w-[22px]" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[18px] font-semibold leading-tight text-zinc-900">{title}</p>
          {subtitle && (
            <p className="mt-1 text-[12px] leading-[1.45] text-zinc-500">{subtitle}</p>
          )}
        </div>
        <span
          className={cn(
            "shrink-0 rounded px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.04em]",
            badgeVariant === "preserver"
              ? "bg-orange-50 text-orange-700"
              : "bg-brand-50 text-brand-700",
          )}
        >
          {badge}
        </span>
      </div>

      {/* Risk meter */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-zinc-500">Risk profile</span>
          <span className="text-[11px] font-semibold text-emerald-600">{riskLabel}</span>
        </div>
        <div className="mt-1.5 flex gap-[3px]">
          {segments.map((on, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-[2px]",
                on
                  ? i === 0
                    ? "bg-emerald-500"
                    : i === 1
                      ? "bg-emerald-400"
                      : i === 2
                        ? "bg-amber-400"
                        : i === 3
                          ? "bg-orange-500"
                          : "bg-danger"
                  : "bg-zinc-100",
              )}
            />
          ))}
        </div>
      </div>

      {/* 2x2 info grid */}
      <div className="grid grid-cols-2 gap-3">
        {infoCells.slice(0, 4).map((c) => (
          <div key={c.key} className="rounded-lg bg-zinc-50 px-3 py-2.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.05em] text-zinc-400">
              {c.key}
            </p>
            <p className="mt-0.5 text-[13px] font-semibold text-zinc-900">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 text-[12px]">
        <span className="text-zinc-400">
          {fileCount} file{fileCount === 1 ? "" : "s"}
          {fileBreakdown ? ` · ${fileBreakdown}` : ""}
        </span>
        <button
          type="button"
          onClick={onView}
          className="inline-flex items-center gap-1 font-semibold text-brand transition-colors hover:text-brand-700"
        >
          View materials <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

// ---------- Adapter for the ResourceCategory data model ----------

const RISK_LEVEL_MAP: Record<string, { level: number; label: string }> = {
  "None (protection)": { level: 0, label: "None" },
  "N/A": { level: 0, label: "—" },
  Low: { level: 1, label: "Low" },
  "Low to Moderate": { level: 2, label: "Low-Mod" },
  Moderate: { level: 3, label: "Moderate" },
  "Moderate to High": { level: 4, label: "Mod-High" },
  High: { level: 4, label: "High" },
  "Very High": { level: 5, label: "Very High" },
};

const FILE_TYPE_LABEL: Record<string, string> = {
  pdf: "PDF",
  xlsx: "XLS",
  pptx: "PPT",
  video: "Video",
};

// Per-category channel hints — falls back to a sensible default if not listed.
const CHANNEL_HINT: Record<string, string> = {
  "mutual-funds": "AMC / Distributor",
  ipo: "ASBA / UPI",
  "pms-aif": "Manager Direct",
  etfs: "Exchange",
  bonds: "RBI Direct",
  "term-insurance": "Insurer Direct",
  "stocks-investment": "Exchange",
  "stocks-trading": "Exchange",
  "futures-options": "Exchange",
  commodities: "MCX / NCDEX",
  "margin-funding": "Broker MTF",
  slbm: "Exchange SLBM",
  las: "NBFC / Bank",
  sif: "AMC",
  "index-funds": "AMC",
  "model-funds": "Manager Direct",
  "private-equity": "Fund Direct",
  "gift-city": "IFSC Broker",
  mld: "Issuer / Broker",
  reits: "Exchange",
  "gold-silver-etf": "Exchange",
  "index-fof": "AMC",
  "corporate-fd": "Issuer / Distributor",
  ulip: "Insurer",
  "health-insurance": "Insurer",
  "guaranteed-returns": "Insurer",
  loan: "NBFC / Bank",
};

export function CategoryCardFor({ category }: { category: ResourceCategory }) {
  const navigate = useNavigate();
  const risk = RISK_LEVEL_MAP[category.riskLevel] ?? { level: 3, label: category.riskLevel };

  const fileBreakdown = useMemo(() => {
    if (category.files.length === 0) return undefined;
    const counts: Record<string, number> = {};
    for (const f of category.files) counts[f.type] = (counts[f.type] ?? 0) + 1;
    return Object.entries(counts)
      .map(([t, n]) => `${n} ${FILE_TYPE_LABEL[t] ?? t}`)
      .join(", ");
  }, [category.files]);

  const infoCells: InfoCell[] = [
    { key: "Minimum", value: category.minTicket },
    { key: "Channel", value: CHANNEL_HINT[category.slug] ?? "Direct" },
    { key: "Audience", value: shortenAudience(category.clientProfile) },
    {
      key: "Goal",
      value: category.type === "wealth-creator" ? "Growth" : "Preservation",
    },
  ];

  return (
    <CategoryCard
      icon={<CategoryIcon name={category.icon} className="h-[22px] w-[22px]" />}
      title={category.name}
      subtitle={category.description}
      badge={category.type === "wealth-creator" ? "Creator" : "Preserver"}
      badgeVariant={category.type === "wealth-creator" ? "creator" : "preserver"}
      riskLevel={risk.level}
      riskLabel={risk.label}
      infoCells={infoCells}
      fileCount={category.files.length}
      fileBreakdown={fileBreakdown}
      onView={() => navigate(`/resource-center/${category.slug}`)}
    />
  );
}

function shortenAudience(profile: string): string {
  // Pull the first age band or short fragment so the cell stays one line.
  const ageMatch = profile.match(/[Aa]ge\s*\d+\+?(?:–\d+)?|\d+\s*[–-]\s*\d+/);
  if (ageMatch) return `Age ${ageMatch[0].replace(/[Aa]ge\s*/, "")}`;
  const first = profile.split(/[,;]/)[0]?.trim();
  return first && first.length <= 22 ? first : profile.slice(0, 22).trim() + "…";
}
