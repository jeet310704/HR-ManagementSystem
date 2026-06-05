import { useSession } from "@/contexts/Session/SessionContext";
import { CheckCircle2, XCircle, Clock, Sparkles } from "lucide-react";
import React from "react";

const TodaysStats = ({ attendance }) => {
  const { sessionData } = useSession();
  const username = sessionData?.email?.split("@")[0] || "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const checkedIn = attendance?.checkedIn;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-slate-500 uppercase tracking-widest mb-1">{greeting},</p>
        <h2 className="text-3xl font-bold text-white capitalize">{username} <span className="text-2xl">👋</span></h2>
        <p className="text-slate-400 mt-1">Here's your status for today.</p>
      </div>

      <div className={`relative rounded-2xl border p-5 flex items-center gap-4 overflow-hidden animate-fade-in-up ${
        checkedIn
          ? "border-emerald-500/30 bg-emerald-500/10"
          : "border-rose-500/30 bg-rose-500/10"
      }`}>
        <div className={`absolute inset-0 bg-gradient-to-r ${checkedIn ? "from-emerald-500/5" : "from-rose-500/5"} to-transparent pointer-events-none`} />
        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${checkedIn ? "bg-emerald-500/20" : "bg-rose-500/20"} shrink-0`}>
          {checkedIn
            ? <CheckCircle2 className="h-7 w-7 text-emerald-400" />
            : <XCircle className="h-7 w-7 text-rose-400" />}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className={`text-base font-semibold ${checkedIn ? "text-emerald-300" : "text-rose-300"}`}>
              {checkedIn ? "Checked In" : "Not Checked In"}
            </h3>
            {checkedIn && (
              <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-0.5">
            {checkedIn
              ? "You're checked in and ready to go! Have a great day."
              : "You haven't checked in yet. Don't forget to mark your attendance!"}
          </p>
        </div>
        {attendance?.checkInTime && (
          <div className="ml-auto text-right shrink-0 hidden sm:block">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Check-in time</p>
            <p className="text-sm font-mono font-semibold text-white mt-0.5">
              {new Date(attendance.checkInTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodaysStats;
