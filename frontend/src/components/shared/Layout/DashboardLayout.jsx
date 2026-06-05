import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "./Sidebar";
import { useSession } from "@/contexts/Session/SessionContext";
import Notifications from "../Notifications/Notifications";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { Sparkles } from "lucide-react";

const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  const h = pad(time.getHours()), m = pad(time.getMinutes()), s = pad(time.getSeconds());
  const dateStr = time.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return (
    <div className="hidden md:flex items-center gap-3 rounded-2xl border border-white/8 bg-white/4 px-4 py-2 shrink-0">
      <div className="live-dot scale-75 shrink-0" />
      <div className="text-right">
        <div className="font-mono text-sm font-semibold text-white tabular-nums">
          {h}:{m}<span className="text-slate-500">:{s}</span>
        </div>
        <div className="text-xs text-slate-500">{dateStr}</div>
      </div>
    </div>
  );
};

const DashboardLayout = ({ navItems }) => {
  const { isLoading } = useSession();
  const location = useLocation();

  const currentPage = navItems.find((item) =>
    item.url === location.pathname ||
    (location.pathname.startsWith(item.url) && item.url !== "/hr/dashboard" && item.url !== "/employee/dashboard")
  ) || navItems[0];

  if (isLoading) return <LoadingScreen />;

  return (
    <SidebarProvider>
      <div className="flex-1 min-h-screen bg-[radial-gradient(ellipse_at_10%_10%,rgba(124,58,237,0.16),transparent_30%),radial-gradient(ellipse_at_90%_90%,rgba(56,189,248,0.12),transparent_32%),linear-gradient(180deg,#020617_0%,#071c36_100%)] text-slate-100 lg:flex w-full">
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0">
          <DashboardSidebar navItems={navItems} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-30 border-b border-white/8 bg-[#020617]/85 backdrop-blur-xl px-6 py-3 shadow-sm shadow-slate-950/30">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <SidebarTrigger className="lg:hidden text-slate-400 hover:text-white shrink-0" />
                {/* Mobile brand */}
                <div className="flex items-center gap-2 lg:hidden shrink-0">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                </div>
                {/* Current page breadcrumb */}
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500 leading-none mb-0.5">HRMSPro</p>
                  <h1 className="text-sm font-semibold text-white leading-tight truncate">{currentPage?.title || "Dashboard"}</h1>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <LiveClock />
                <Notifications />
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 min-w-0 overflow-x-hidden p-6 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
