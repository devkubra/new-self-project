import { useState } from "react";
import { Lightbulb, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const MOCK_RESPONSES = [
  "Acknowledge the concern first. Then anchor on time horizon — most fears collapse when you reframe to 7+ years.",
  "Show post-tax returns vs FD. Move the conversation from 'risk' to 'after-tax outcome at goal year'.",
  "Offer a SIP top-up at a smaller ticket as a low-friction next step. Re-engage on the same objection in the next call.",
];

export function ObjectionCoachDialog() {
  const [objection, setObjection] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);

  function handleAsk() {
    if (!objection.trim()) return;
    setLoading(true);
    setAnswer(null);
    setTimeout(() => {
      setAnswer(MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]);
      setLoading(false);
    }, 1000);
  }

  return (
    <Dialog
      onOpenChange={(o) => {
        if (!o) {
          setObjection("");
          setAnswer(null);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">
          <Lightbulb className="h-4 w-4" /> Objection coach
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Objection coach</DialogTitle>
          <DialogDescription>
            Paste the client objection. Get an AI-generated response (mock).
          </DialogDescription>
        </DialogHeader>
        <Textarea
          placeholder="e.g. Markets are at all-time highs — should I wait?"
          value={objection}
          onChange={(e) => setObjection(e.target.value)}
          rows={4}
        />
        <Button onClick={handleAsk} disabled={loading || !objection.trim()}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? "Thinking…" : "Get response"}
        </Button>
        {answer && (
          <div className="rounded border bg-muted/40 p-4 text-sm">
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Suggested response
            </p>
            <p>{answer}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
