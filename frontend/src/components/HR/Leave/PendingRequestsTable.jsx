import React from "react";
import { LeaveRequestAction } from "./LeaveRequestAction";

const PendingRequestsTable = ({ leaveRequests, setIsLoading, setRefresh }) => {
  const pending = leaveRequests.filter((r) => r.status === "pending");
  return (
    <div className="dark-table w-full">
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            {["Employee", "Leave Type", "Start Date", "End Date", "Reason", "Days", "Actions"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pending.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>
                No pending leave requests.
              </td>
            </tr>
          ) : (
            pending.map((row, i) => {
              const start = new Date(row.startdate), end = new Date(row.enddate);
              const days = Math.floor((end - start) / 86400000) + 1;
              return (
                <tr key={i}>
                  <td className="font-medium text-slate-200">{row.name}</td>
                  <td>
                    <span className="inline-flex rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-0.5 text-xs text-sky-300 capitalize">
                      {row.leavetype}
                    </span>
                  </td>
                  <td>{start.toLocaleDateString()}</td>
                  <td>{end.toLocaleDateString()}</td>
                  <td style={{ maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis" }}>{row.reason}</td>
                  <td className="font-medium">{days}d</td>
                  <td>
                    <div className="flex gap-2">
                      <LeaveRequestAction status="Approve" employeeid={row.employeeid} type={row.leavetype} days={days} setIsLoading={setIsLoading} setRefresh={setRefresh} />
                      <LeaveRequestAction status="Reject" employeeid={row.employeeid} type="" days="" setIsLoading={setIsLoading} setRefresh={setRefresh} />
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PendingRequestsTable;
