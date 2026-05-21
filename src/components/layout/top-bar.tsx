import { useNavigate } from "react-router-dom";
import { Bell, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RoleBadge } from "@/components/shared/role-badge";
import { useSession } from "@/store/session";

export function TopBar() {
  const navigate = useNavigate();
  const role = useSession((s) => s.activeRole);
  const setRole = useSession((s) => s.setRole);

  function handleLogout() {
    setRole(null);
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center lg:hidden">
        <img src="/logo.png" alt="Equitywala" className="h-8 w-auto" />
      </div>

      <div className="ml-auto flex flex-1 items-center justify-end gap-2">
        <div className="hidden md:flex relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search research, clients, products…"
            className="h-9 w-full rounded border bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        {role && <RoleBadge role={role} />}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring">
              <Avatar>
                <AvatarFallback>
                  {role ? role.slice(0, 2).toUpperCase() : "EW"}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate("/account")}>Account</DropdownMenuItem>
            <DropdownMenuItem onSelect={handleLogout} className="text-danger">
              <LogOut className="mr-2 h-4 w-4" /> Switch role
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
