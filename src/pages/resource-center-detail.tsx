import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryIcon } from "@/components/resource-center/category-icon";
import { FileCard } from "@/components/resource-center/file-card";
import {
  FileFilterBar,
  type FileSort,
  type FileTypeFilter,
} from "@/components/resource-center/file-filter-bar";
import { TalkingPointsCard } from "@/components/resource-center/talking-points-card";
import { RecentEnhancementsCard } from "@/components/resource-center/recent-enhancements-card";
import { api } from "@/lib/api";

const TYPE_LABEL = {
  "wealth-creator": "Wealth Creator",
  "wealth-preserver": "Wealth Preserver",
} as const;

export function ResourceCenterDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["resource-categories"],
    queryFn: api.resourceCategories,
  });

  const [typeFilter, setTypeFilter] = useState<FileTypeFilter>("all");
  const [sort, setSort] = useState<FileSort>("latest");
  const [query, setQuery] = useState("");

  const category = categories.find((c) => c.slug === slug);

  const filteredFiles = useMemo(() => {
    if (!category) return [];
    const matched = category.files.filter((f) => {
      if (typeFilter !== "all" && f.type !== typeFilter) return false;
      if (query && !f.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    return matched.sort((a, b) => {
      if (sort === "alpha") return a.name.localeCompare(b.name);
      return a.uploadedAt < b.uploadedAt ? 1 : -1;
    });
  }, [category, typeFilter, sort, query]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <p>Category not found.</p>
        <Button onClick={() => navigate("/resource-center")} variant="outline" className="mt-3">
          Back to Resource Center
        </Button>
      </div>
    );
  }

  const fileTypeCounts = category.files.reduce<Record<string, number>>((acc, f) => {
    acc[f.type] = (acc[f.type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Alert variant="info" className="border-brand/30 bg-brand/5">
        <AlertDescription className="text-xs text-muted-foreground">
          All materials are for internal use only. Do not share raw files externally without
          compliance review. Shared links must include the standard disclaimer.
        </AlertDescription>
      </Alert>

      <button
        type="button"
        onClick={() => navigate("/resource-center")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Resource Center
      </button>

      <header className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
            <CategoryIcon name={category.icon} className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{category.name}</h1>
              <Badge variant={category.type === "wealth-creator" ? "default" : "warn"}>
                {TYPE_LABEL[category.type]}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{category.description}</p>
          </div>
        </div>

        <Card>
          <CardContent className="grid gap-4 p-5 sm:grid-cols-3">
            <Meta label="Client profile" value={category.clientProfile} />
            <Meta label="Risk level" value={category.riskLevel} />
            <Meta label="Min ticket" value={category.minTicket} />
          </CardContent>
        </Card>

        {category.files.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Badge variant="muted">
              {category.files.length} file{category.files.length === 1 ? "" : "s"}
            </Badge>
            {Object.entries(fileTypeCounts).map(([t, n]) => (
              <Badge key={t} variant="outline">
                {n} {t.toUpperCase()}
              </Badge>
            ))}
          </div>
        )}
      </header>

      <section className="space-y-4">
        <FileFilterBar
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          sort={sort}
          onSortChange={setSort}
          query={query}
          onQueryChange={setQuery}
        />

        {category.files.length === 0 ? (
          <div className="rounded-md border border-dashed p-12 text-center text-sm text-muted-foreground">
            No files uploaded for this category yet.
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="rounded-md border border-dashed p-12 text-center text-sm text-muted-foreground">
            No files match those filters.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFiles.map((f) => (
              <FileCard key={f.id} file={f} categoryName={category.name} />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <TalkingPointsCard categoryName={category.name} points={category.talkingPoints} />
        <RecentEnhancementsCard enhancements={category.recentEnhancements} />
      </section>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}
