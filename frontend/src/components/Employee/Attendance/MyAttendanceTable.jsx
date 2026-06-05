import React from 'react';

const MyAttendanceTable = ({ allAttendance }) => (
  <div className="dark-table w-full">
    <table style={{ width: "100%" }}>
      <thead>
        <tr>
          {["Date", "Check In", "Check Out", "Hours Worked", "Status"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {allAttendance.length === 0 ? (
          <tr><td colSpan={5} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No attendance records found.</td></tr>
        ) : (
          allAttendance.map((row, i) => (
            <tr key={i}>
              <td className="font-medium text-slate-200">{new Date(row.date).toLocaleDateString()}</td>
              <td>{row.checkin ? new Date(row.checkin).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}</td>
              <td>{row.checkout ? new Date(row.checkout).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}</td>
              <td>{row.workhours != null ? `${row.workhours}h` : "—"}</td>
              <td>
                <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  row.status === "Present"
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                    : "bg-rose-500/15 border-rose-500/30 text-rose-400"
                }`}>
                  {row.status || "—"}
                </span>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default MyAttendanceTable;
