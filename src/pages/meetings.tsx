import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { CalendarPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export function MeetingsPage() {
  const navigate = useNavigate();
  const { data: meetings = [] } = useQuery({ queryKey: ["meetings"], queryFn: api.meetings });
  const { data: clients = [] } = useQuery({ queryKey: ["clients"], queryFn: api.clients });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Meetings</h1>
          <p className="text-sm text-muted-foreground">Upcoming and booked sessions.</p>
        </div>
        <Button onClick={() => navigate("/meetings/book")}>
          <CalendarPlus className="h-4 w-4" /> Book meeting
        </Button>
      </div>

      <div className="space-y-3">
        {meetings.map((m) => {
          const client = clients.find((c) => c.id === m.clientId);
          return (
            <Card key={m.id}>
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{client?.name ?? "Unknown client"}</p>
                    <Badge variant="muted">with {m.analyst}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(m.bookedAt)} · {m.notes}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Open agenda
                </Button>
              </CardContent>
            </Card>
          );
        })}
        {meetings.length === 0 && (
          <p className="text-sm text-muted-foreground">No meetings booked yet.</p>
        )}
      </div>
    </div>
  );
}
