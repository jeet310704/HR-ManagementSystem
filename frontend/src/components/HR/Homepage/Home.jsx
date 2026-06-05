import React, { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard";
import {
  CircleDollarSign, ClipboardPen, Hourglass, Megaphone,
  Star, UserRoundCheck, UserRoundX, TrendingUp, Zap, Plus,
} from "lucide-react";
import { AvgPerformanceChart } from "./AvgPerformanceChart";
import api from "@/lib/api";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import AddEmployeeForm from "../ManageEmployees/AddEmployeeForm";
import AnnouncementsDialog from "@/components/shared/Announcements/AnnouncementsDialog";
import RecruitmentJobAdd from "../Recruitment/RecruitmentJobAdd";
import { useSession } from "@/contexts/Session/SessionContext";

const SkeletonCard = () => (
  <div className="h-24 rounded-2xl bg-white/4 border border-white/8 animate-pulse" />
);

const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const { sessionData } = useSession();

  const userName = sessionData?.email?.split("@")[0] || "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    const fetchSummaryData = async () => {
      setIsLoading(true);
      try {
        const response = await api.get("/hrDashboard/summary", { withCredentials: true });
        setSummaryData(response.data);
      } catch {
        toast.error("Failed to fetch dashboard summary");
      } finally {
        setIsLoading(false);
      }
    };
    fetchSummaryData();
    setRefresh(false);
  }, [refresh]);

  const summaryCards = summaryData
    ? [
        { logo: UserRoundCheck, number: summaryData.attendance.checkins, text: "Check-ins Today", colorIndex: 0, to: "/hr/dashboard/attendance" },
        { logo: UserRoundX, number: summaryData.attendance.noCheckins, text: "No Check-ins", colorIndex: 1, to: "/hr/dashboard/attendance" },
        { logo: Hourglass, number: summaryData.pendingLeaves, text: "Pending Leaves", colorIndex: 2, to: "/hr/dashboard/leave" },
        { logo: CircleDollarSign, number: summaryData.pendingPayrolls, text: "Pending Payrolls", colorIndex: 3, to: "/hr/dashboard/payroll" },
        { logo: ClipboardPen, number: summaryData.jobApplications, text: "Job Applications", colorIndex: 4, to: "/hr/dashboard/recruitment" },
        { logo: Star, number: summaryData.pendingReviews, text: "Pending Reviews", colorIndex: 5, to: "/hr/dashboard/performance" },
      ]
    : [];

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="animate-fade-in-up">
        <p className="text-sm text-slate-500 uppercase tracking-widest mb-1">{greeting},</p>
        <h1 className="text-3xl font-bold text-white capitalize">{userName} 👋</h1>
        <p className="text-slate-400 mt-1">Here's what's happening with your team today.</p>
      </div>

      {/* Summary Cards */}
      <div className="animate-fade-in-up delay-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-violet-400" />
            Live Overview
          </h2>
          <span className="flex items-center gap-1.5 text-xs text-emerald-400">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Real-time data
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {isLoading || !summaryData
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : summaryCards.map((card, i) => (
                <div key={card.text} className={`animate-fade-in-up delay-${(i + 1) * 100}`}>
                  <SummaryCard {...card} />
                </div>
              ))}
        </div>
      </div>

      {/* Performance Chart */}
      <div className="animate-fade-in-up delay-300">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Star className="h-5 w-5 text-amber-400" />
            Performance Trend
          </h2>
          <Link
            to="/hr/dashboard/performance"
            className="text-xs text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1"
          >
            View all →
          </Link>
        </div>
        <AvgPerformanceChart />
      </div>

      {/* Quick Actions */}
      <div className="animate-fade-in-up delay-400">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-cyan-400" />
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <AddEmployeeForm setIsLoading={() => {}} setRefresh={() => {}} />
          <AnnouncementsDialog setRefreshData={() => {}} setIsAdding={() => {}} />
          <RecruitmentJobAdd setRefresh={() => {}} />
        </div>
      </div>
    </div>
  );
};

export default Home;
