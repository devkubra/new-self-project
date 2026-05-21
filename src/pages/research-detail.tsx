import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, FileText, ShieldAlert, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ComplianceBanner } from "@/components/shared/compliance-banner";
import { WhatsAppShareButton } from "@/components/shared/whatsapp-share-button";
import { api } from "@/lib/api";
import { formatDate, formatINR } from "@/lib/utils";

export function ResearchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: research = [] } = useQuery({ queryKey: ["research"], queryFn: api.research });
  const item = research.find((r) => r.id === id);

  if (research.length === 0) return null;
  if (!item) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <p>Research note not found.</p>
        <Button onClick={() => navigate("/research")} variant="outline" className="mt-3">
          Back to library
        </Button>
      </div>
    );
  }

  const shareMessage = `${item.title}\n\n${item.summary}\n\nRating: ${item.rating}${item.priceTarget ? ` · Target ${formatINR(item.priceTarget)}` : ""}\n\nFull note: equitywala.in/research/${item.id}\n\nDisclaimer: Investments in securities markets are subject to market risks. SEBI Reg INH000012345.`;

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-24">
      <button
        type="button"
        onClick={() => navigate("/research")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Research library
      </button>

      <ComplianceBanner />

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="muted">{item.product}</Badge>
          <Badge variant="outline">{item.sector}</Badge>
          <Badge
            variant={
              item.rating === "Buy" ? "accent" : item.rating === "Reduce" ? "danger" : "warn"
            }
          >
            {item.rating}
          </Badge>
          <Badge variant="muted">Version {item.version}</Badge>
        </div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight">{item.title}</h1>
        <p className="text-sm text-muted-foreground">
          {item.analystName} · Published {formatDate(item.publishedAt)} · SEBI Reg INH000012345
        </p>
      </header>

      <Card>
        <CardContent className="space-y-3 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Executive summary
          </h2>
          <p>{item.summary}</p>
          <ul className="space-y-2 pl-4 text-sm">
            {item.bullets.map((b, i) => (
              <li key={i} className="list-disc">
                {b}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {item.priceTarget && (
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Price target
              </p>
              <p className="text-2xl font-semibold">{formatINR(item.priceTarget)}</p>
            </div>
            <Badge variant="accent">{item.rating}</Badge>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="space-y-3 p-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <ShieldAlert className="h-4 w-4" /> Risk factors
          </h2>
          <ul className="space-y-2 pl-4 text-sm">
            {item.riskFactors.map((r, i) => (
              <li key={i} className="list-disc">
                {r}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-2 p-6 text-sm text-muted-foreground">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Disclosures
          </h2>
          <p>{item.disclosures}</p>
          <Separator className="my-3" />
          <p>
            Grievance officer: grievance@equitywala.in · SCORES:{" "}
            <Link className="underline" to="#">
              SEBI SCORES portal
            </Link>{" "}
            · ODR:{" "}
            <Link className="underline" to="#">
              Online Dispute Resolution
            </Link>
          </p>
        </CardContent>
      </Card>

      <div className="fixed inset-x-0 bottom-16 z-10 border-t bg-background/95 px-4 py-3 backdrop-blur lg:bottom-0 lg:px-8">
        <div className="mx-auto flex max-w-4xl items-center gap-2">
          <WhatsAppShareButton message={shareMessage} />
          <Button
            variant="outline"
            onClick={() =>
              toast("Summary generated", {
                description: "5-bullet summary copied to clipboard (mock).",
              })
            }
          >
            <Sparkles className="h-4 w-4" /> Generate summary
          </Button>
          <Button variant="ghost">
            <FileText className="h-4 w-4" /> View full PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
