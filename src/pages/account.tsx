import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { RoleBadge } from "@/components/shared/role-badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSession } from "@/store/session";
import type { Role } from "@/types/schemas";

export function AccountPage() {
  const navigate = useNavigate();
  const role = useSession((s) => s.activeRole);
  const setRole = useSession((s) => s.setRole);
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [smsNotif, setSmsNotif] = useState(true);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Account</h1>
        <p className="text-sm text-muted-foreground">Profile, preferences, and registration info.</p>
      </div>

      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <Avatar className="h-16 w-16">
            <AvatarFallback>EW</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-lg font-medium">Demo User</p>
            <p className="text-sm text-muted-foreground">demo@equitywala.in</p>
            <div className="mt-2 flex items-center gap-2">{role && <RoleBadge role={role} />}</div>
          </div>
          <Button variant="outline">Edit profile</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-6">
          <h2 className="text-base font-semibold">Notifications</h2>
          <Row label="Email" hint="Daily digest of opens and shares" value={emailNotif} onChange={setEmailNotif} />
          <Separator />
          <Row label="Push" hint="Real-time engagement alerts" value={pushNotif} onChange={setPushNotif} />
          <Separator />
          <Row label="SMS" hint="Compliance flags only" value={smsNotif} onChange={setSmsNotif} />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-6">
          <h2 className="text-base font-semibold">Demo · role switcher</h2>
          <p className="text-sm text-muted-foreground">
            For demo purposes only. In production this is gated by SSO.
          </p>
          <Select value={role ?? undefined} onValueChange={(v) => setRole(v as Role)}>
            <SelectTrigger className="w-[260px]">
              <SelectValue placeholder="Pick role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="rm">Relationship Manager</SelectItem>
              <SelectItem value="partner">Partner</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={() => {
              setRole(null);
              navigate("/login");
            }}
          >
            Sign out
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-2 p-6 text-sm text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">Registration</h2>
          <p>SEBI Research Analyst Registration · INH000012345</p>
          <p>Grievance officer · grievance@equitywala.in</p>
          <p>Compliance officer · compliance@equitywala.in</p>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: boolean;
  onChange: (b: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <Switch checked={value} onCheckedChange={onChange} />
    </div>
  );
}
