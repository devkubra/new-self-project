import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./nav-config";
import { useSession } from "@/store/session";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const role = useSession((s) => s.activeRole);
  if (!role) return null;
  const items = NAV_ITEMS.filter((item) => item.mobile && item.roles.includes(role)).slice(0, 5);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t bg-card lg:hidden">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              "flex flex-1 flex-col items-center gap-1 py-2 text-xs",
              isActive ? "text-brand" : "text-muted-foreground",
            )
          }
        >
          <item.icon className="h-5 w-5" />
          <span className="text-[10px] font-medium">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
