import React, { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Loader2, LogOut, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "@/lib/api";
import { toast } from "sonner";
import { useSession } from "@/contexts/Session/SessionContext";
import { disconnectSocket } from "@/lib/socketService";

const DashboardSidebar = ({ navItems }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionData, setSessionData } = useSession();
  const { isMobile, setOpenMobile } = useSidebar();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
      toast.success("See you soon!");
      disconnectSocket();
      navigate("/login");
      setTimeout(() => setSessionData(null), 10);
    } catch (error) {
      console.error("Logout failed", error);
      toast.error("Logout failed! Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  const userName = sessionData?.email ? sessionData.email.split("@")[0] : "Guest";
  const userRole = sessionData?.role
    ? sessionData.role === "hr"
      ? "HR Manager"
      : sessionData.role === "admin"
      ? "Administrator"
      : "Employee"
    : "Guest";
  const initials = userName?.slice(0, 2).toUpperCase() || "G";

  return (
    <Sidebar className="min-h-screen w-full border-r border-white/8 bg-[rgba(7,14,32,0.97)] shadow-2xl shadow-slate-950/50">
      <SidebarContent className="flex h-full flex-col justify-between px-4 py-6">
        <div>
          {/* Brand */}
          <SidebarGroup>
            <SidebarGroupLabel className="mb-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-900/40 animate-glow-pulse shrink-0">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">HRMS<span className="text-gradient">Pro</span></span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="live-dot" style={{ width: "6px", height: "6px" }} />
                  <span className="text-xs text-emerald-400">System Online</span>
                </div>
              </div>
            </SidebarGroupLabel>

            <SidebarGroupContent>
              {/* User card */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/4 p-4 mb-6">
                <Avatar className="h-11 w-11 rounded-xl shrink-0">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${userName}&backgroundColor=7c3aed`} />
                  <AvatarFallback className="rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white font-bold text-sm">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white capitalize truncate">{userName}</p>
                  <p className="text-xs text-slate-400 truncate">{userRole}</p>
                </div>
                <div className="ml-auto shrink-0">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
                </div>
              </div>

              {/* Nav items */}
              <SidebarMenu className="space-y-1">
                {navItems.map((item, idx) => {
                  const isActive = location.pathname === item.url;
                  return (
                    <SidebarMenuItem
                      key={item.title}
                      className="animate-fade-in-left"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <SidebarMenuButton asChild>
                        <Link
                          to={item.url}
                          onClick={() => isMobile && setOpenMobile(false)}
                          className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-gradient-to-r from-violet-600/30 to-purple-600/20 text-white border border-violet-500/30"
                              : "text-slate-400 hover:text-white hover:bg-white/6 border border-transparent"
                          }`}
                        >
                          {isActive && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full bg-gradient-to-b from-violet-400 to-cyan-400" />
                          )}
                          <item.icon className={`h-4 w-4 shrink-0 transition-colors ${isActive ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                          <span className="truncate">{item.title}</span>
                          {isActive && (
                            <div className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>

        <SidebarFooter className="pt-4 border-t border-white/8">
          <Button
            variant="ghost"
            className="w-full justify-start text-sm text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl py-3"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? (
              <Loader2 className="animate-spin h-4 w-4 mr-3" />
            ) : (
              <LogOut className="h-4 w-4 mr-3" />
            )}
            {isLoggingOut ? "Signing out..." : "Sign out"}
          </Button>
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
};

export default DashboardSidebar;
