import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ComplianceBanner } from "@/components/shared/compliance-banner";
import { ResearchCard } from "@/components/shared/research-card";
import { api } from "@/lib/api";

const TABS = ["All", "Stocks", "MF", "PMS/AIF", "Commodities", "IPO", "NFO", "Others"] as const;

export function ResearchLibraryPage() {
  const { data: research = [] } = useQuery({ queryKey: ["research"], queryFn: api.research });
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [rating, setRating] = useState<string>("any");
  const [sector, setSector] = useState<string>("any");

  const sectors = useMemo(
    () => Array.from(new Set(research.map((r) => r.sector))),
    [research],
  );

  const filtered = useMemo(() => {
    return research.filter((r) => {
      if (tab !== "All" && r.product !== tab) return false;
      if (rating !== "any" && r.rating !== rating) return false;
      if (sector !== "any" && r.sector !== sector) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !r.title.toLowerCase().includes(q) &&
          !r.summary.toLowerCase().includes(q) &&
          !r.analystName.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [research, query, tab, rating, sector]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <ComplianceBanner />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Research</h1>
        <p className="text-sm text-muted-foreground">
          SEBI-compliant analyst coverage across products and sectors.
        </p>
      </div>

      <div className="space-y-3">
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, analyst, or summary…"
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Select value={rating} onValueChange={setRating}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any rating</SelectItem>
              <SelectItem value="Buy">Buy</SelectItem>
              <SelectItem value="Hold">Hold</SelectItem>
              <SelectItem value="Reduce">Reduce</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sector} onValueChange={setSector}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any sector</SelectItem>
              {sectors.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof TABS)[number])}>
          <TabsList className="flex-wrap h-auto">
            {TABS.map((t) => (
              <TabsTrigger key={t} value={t}>
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed p-12 text-center text-sm text-muted-foreground">
          No research matches those filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <ResearchCard key={r.id} research={r} />
          ))}
        </div>
      )}
    </div>
  );
}
