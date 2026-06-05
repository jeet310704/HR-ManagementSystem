import React, { useEffect, useState } from "react";
import PerformanceReviewCard from "../Performance/PerformanceReviewCard";
import HomeSummaryCards from "./HomeSummaryCards";
import TodaysStats from "./TodaysStats";
import LeaveRequestDialog from "./../LeaveRequests/LeaveRequestDialog";
import { toast } from "sonner";
import api from "@/lib/api";
import { Star, Calendar, BarChart3, Clock, Zap } from "lucide-react";

const SkeletonCard = () => (
  <div className="h-28 rounded-2xl bg-white/4 border border-white/8 animate-pulse" />
);

const EmployeeHome = () => {
  const [dashboardData, setDashboardData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      setIsLoading(true);
      try {
        const response = await api.get("/employees/home/me", { withCredentials: true });
        setDashboardData(response.data.home);
      } catch (e) {
        console.error(e);
        toast.error("Failed to load dashboard data.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const leaves = dashboardData?.remainingLeaves;
  const statCards = !isLoading && dashboardData
    ? [
        {
          type: "performance",
          icon: Star,
          title: "Overall Rating",
          value: dashboardData.overallRating
            ? `${dashboardData.overallRating} / 5.0`
            : "N/A",
          tooltip: "Average of your recent performance reviews",
          color: "from-amber-500/15 to-orange-600/8",
          border: "border-amber-500/20",
          iconColor: "text-amber-400",
        },
        {
          type: "attendance",
          icon: BarChart3,
          title: "Attendance Rate",
          value: `${dashboardData.attendancePercentage || 0}%`,
          tooltip: `You've maintained a ${dashboardData.attendancePercentage}% attendance rate`,
          color: "from-emerald-500/15 to-teal-600/8",
          border: "border-emerald-500/20",
          iconColor: "text-emerald-400",
        },
        {
          type: "leave",
          icon: Calendar,
          title: "Pending Leave Requests",
          value: dashboardData.pendingLeaveRequests ?? 0,
          tooltip: `${dashboardData.pendingLeaveRequests} unapproved leave requests`,
          color: "from-sky-500/15 to-cyan-600/8",
          border: "border-sky-500/20",
          iconColor: "text-sky-400",
        },
        leaves
          ? {
              type: "leavesRemaining",
              icon: Clock,
              title: "Leave Balances",
              value: `${leaves.annual_leave_remaining} annual`,
              sub: `${leaves.sick_leave_remaining} sick · ${leaves.casual_leave_remaining} casual`,
              tooltip: `Annual: ${leaves.annual_leave_remaining} | Sick: ${leaves.sick_leave_remaining} | Casual: ${leaves.casual_leave_remaining} | Parental: ${leaves.parental_leave_remaining}`,
              color: "from-violet-500/15 to-purple-600/8",
              border: "border-violet-500/20",
              iconColor: "text-violet-400",
            }
          : null,
      ].filter(Boolean)
    : [];

  return (
    <div className="space-y-8">
      {/* Welcome + Attendance Status */}
      <div className="animate-fade-in-up">
        {isLoading ? (
          <div className="h-32 rounded-2xl bg-white/4 border border-white/8 animate-pulse" />
        ) : (
          <TodaysStats attendance={dashboardData?.checkInStatus || {}} />
        )}
      </div>

      {/* Stats Grid */}
      <div className="animate-fade-in-up delay-200">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-violet-400" />
          Your Stats
        </h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : statCards.map((card, i) => (
                <div
                  key={card.type}
                  className={`rounded-2xl border ${card.border} bg-gradient-to-br ${card.color} p-5 card-hover animate-fade-in-up delay-${(i + 1) * 100}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                  </div>
                  <p className="text-2xl font-bold text-white">{card.value}</p>
                  {card.sub && <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>}
                  <p className="text-xs text-slate-400 mt-1">{card.title}</p>
                </div>
              ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="animate-fade-in-up delay-400">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-cyan-400" />
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <LeaveRequestDialog setRefresh={() => {}} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeHome;
