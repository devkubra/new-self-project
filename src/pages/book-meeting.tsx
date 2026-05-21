import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";

const ANALYSTS = ["Vikram Shah", "Neha Bansal", "Sameer Joshi"];

export function BookMeetingPage() {
  const navigate = useNavigate();
  const { data: clients = [] } = useQuery({ queryKey: ["clients"], queryFn: api.clients });
  const [clientId, setClientId] = useState("");
  const [analyst, setAnalyst] = useState("");
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientId || !analyst || !date) return;
    setSubmitted(true);
    toast.success("Meeting booked");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <button
        type="button"
        onClick={() => navigate("/meetings")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Meetings
      </button>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Book a meeting</h1>
        <p className="text-sm text-muted-foreground">
          Schedule a session between a client and an analyst.
        </p>
      </div>

      {submitted ? (
        <Card>
          <CardContent className="space-y-3 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-accent" />
            <p className="text-lg font-medium">Meeting confirmed</p>
            <p className="text-sm text-muted-foreground">
              {clients.find((c) => c.id === clientId)?.name} with {analyst} on {date}.
            </p>
            <Button onClick={() => navigate("/meetings")}>Back to meetings</Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label>Client</Label>
                <Select value={clientId} onValueChange={setClientId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Analyst</Label>
                <Select value={analyst} onValueChange={setAnalyst}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select analyst" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANALYSTS.map((a) => (
                      <SelectItem key={a} value={a}>
                        {a}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date &amp; time</Label>
                <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <Button type="submit" disabled={!clientId || !analyst || !date}>
                Confirm booking
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
