import React from "react";

const Bar = ({ used, total }) => {
  const pct = total > 0 ? Math.min((used / total) * 100, 100) : 0;
  return (
    <div className="flex items-center gap-2 min-w-[120px]">
      <div className="flex-1 h-1.5 rounded-full bg-white/10">
        <div className="h-full rounded-full bg-violet-500" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-slate-400 tabular-nums">{Number(total) - Number(used)} left</span>
    </div>
  );
};

const LeaveBalancesTable = ({ leaveBalances }) => (
  <div className="dark-table w-full">
    <table style={{ width: "100%" }}>
      <thead>
        <tr>
          {["Employee", "Sick", "Annual", "Casual", "Parental"].map((h) => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {leaveBalances.length === 0 ? (
          <tr><td colSpan={5} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No data available.</td></tr>
        ) : (
          leaveBalances.map((row, i) => (
            <tr key={i}>
              <td className="font-medium text-slate-200">{row.name}</td>
              {[["sick_leave_used", "sick_leave_total"], ["annual_leave_used", "annual_leave_total"], ["casual_leave_used", "casual_leave_total"], ["parental_leave_used", "parental_leave_total"]].map(([u, t]) => (
                <td key={t}><Bar used={row[u]} total={row[t]} /></td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default LeaveBalancesTable;
