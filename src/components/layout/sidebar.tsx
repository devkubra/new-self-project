import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { NAV_ITEMS } from "./nav-config";
import { useSession } from "@/store/session";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const navigate = useNavigate();
  const role = useSession((s) => s.activeRole);
  const setRole = useSession((s) => s.setRole);
  if (!role) return null;

  const items = NAV_ITEMS.filter((item) => item.roles.includes(role) && item.to !== "/account");
  const accountItem = NAV_ITEMS.find((item) => item.to === "/account");

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-colors",
      isActive
        ? "bg-brand text-white"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    );

  function handleLogout() {
    setRole(null);
    navigate("/login");
  }

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:bg-card">
      <div className="flex h-16 items-center justify-center border-b px-4">
        <img
          src="/logo.png"
          alt="Equitywala"
          className="max-h-10 w-auto max-w-full object-contain"
        />
      </div>
      <nav className="flex flex-1 flex-col p-3">
        <div className="space-y-1">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="mt-auto space-y-1 border-t pt-3">
          {accountItem && (
            <NavLink to={accountItem.to} className={linkClass}>
              <accountItem.icon className="h-4 w-4" />
              {accountItem.label}
            </NavLink>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-danger/10 hover:text-danger"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </nav>
    </aside>
  );
}
