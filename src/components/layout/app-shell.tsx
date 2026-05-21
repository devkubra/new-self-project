import { Navigate, Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { TopBar } from "./top-bar";
import { BottomNav } from "./bottom-nav";
import { useSession } from "@/store/session";

export function AppShell() {
  const role = useSession((s) => s.activeRole);
  if (!role) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 px-4 py-6 pb-24 lg:px-8 lg:pb-10">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
