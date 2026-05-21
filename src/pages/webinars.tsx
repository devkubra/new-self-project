import { useQuery } from "@tanstack/react-query";
import { Play, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import type { Webinar } from "@/types/schemas";

export function WebinarsPage() {
  const { data: webinars = [] } = useQuery({ queryKey: ["webinars"], queryFn: api.webinars });
  const upcoming = webinars.filter((w) => w.upcoming);
  const replays = webinars.filter((w) => !w.upcoming);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Webinars</h1>
        <p className="text-sm text-muted-foreground">
          Live sessions and the replay library.
        </p>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="replays">Replays ({replays.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((w) => (
              <UpcomingCard key={w.id} webinar={w} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="replays">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {replays.map((w) => (
              <ReplayCard key={w.id} webinar={w} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function UpcomingCard({ webinar }: { webinar: Webinar }) {
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <Badge variant="accent">{webinar.product}</Badge>
          <Badge variant="muted">{webinar.durationMin} min</Badge>
        </div>
        <p className="font-medium leading-snug">{webinar.title}</p>
        <p className="text-sm text-muted-foreground">{formatDate(webinar.date)}</p>
        <Button size="sm">Register</Button>
      </CardContent>
    </Card>
  );
}

function ReplayCard({ webinar }: { webinar: Webinar }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative flex aspect-video items-center justify-center bg-brand text-white">
        <Video className="h-10 w-10 opacity-70" />
        <Button
          size="icon"
          variant="accent"
          className="absolute inset-0 m-auto h-12 w-12 rounded-full"
        >
          <Play className="h-5 w-5" />
        </Button>
      </div>
      <CardContent className="space-y-2 p-4">
        <Badge variant="muted">{webinar.product}</Badge>
        <p className="font-medium leading-snug">{webinar.title}</p>
        <p className="text-xs text-muted-foreground">{formatDate(webinar.date)}</p>
      </CardContent>
    </Card>
  );
}
