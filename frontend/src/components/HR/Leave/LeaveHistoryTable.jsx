import React from "react";

const statusStyle = {
  approved: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
  rejected: "bg-rose-500/15 border-rose-500/30 text-rose-400",
  pending:  "bg-amber-500/15 border-amber-500/30 text-amber-400",
};

const LeaveHistoryTable = ({ leaveRequests }) => {
  const rows = leaveRequests.filter((r) => r.status !== "pending");
  return (
    <div className="dark-table w-full">
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            {["Employee", "Type", "Start", "End", "Days", "Reason", "Status", "Remarks"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={8} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No history yet.</td></tr>
          ) : (
            rows.map((row, i) => {
              const days = Math.floor((new Date(row.enddate) - new Date(row.startdate)) / 86400000) + 1;
              return (
                <tr key={i}>
                  <td className="font-medium text-slate-200">{row.name}</td>
                  <td><span className="inline-flex rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-0.5 text-xs text-sky-300 capitalize">{row.leavetype}</span></td>
                  <td>{new Date(row.startdate).toLocaleDateString()}</td>
                  <td>{new Date(row.enddate).toLocaleDateString()}</td>
                  <td>{days}d</td>
                  <td style={{ maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis" }} className="capitalize">{row.reason}</td>
                  <td><span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyle[row.status] || statusStyle.pending}`}>{row.status}</span></td>
                  <td className="text-slate-400">{row.hrremarks || "—"}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveHistoryTable;
