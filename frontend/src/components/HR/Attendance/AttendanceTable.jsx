import React from "react";

const fmt = (t) => {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  const d = new Date(Date.UTC(1970, 0, 1, h, m));
  d.setUTCHours(d.getUTCHours() + 5);
  const hh = d.getUTCHours(), mm = d.getUTCMinutes();
  const ampm = hh >= 12 ? "PM" : "AM";
  return `${hh % 12 || 12}:${String(mm).padStart(2, "0")} ${ampm}`;
};

const AttendanceTable = ({ attendance }) => (
  <div className="dark-table w-full">
    <table style={{ width: "100%" }}>
      <thead>
        <tr>
          {["Employee", "Date", "Check In", "Check Out", "Hours", "Status"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {attendance.length === 0 ? (
          <tr>
            <td colSpan={6} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>
              No attendance records found.
            </td>
          </tr>
        ) : (
          attendance.map((row, i) => (
            <tr key={i}>
              <td className="font-medium text-slate-200">{row.name || row.username}</td>
              <td>{row.date ? new Date(row.date).toLocaleDateString() : "—"}</td>
              <td>{fmt(row.checkin)}</td>
              <td>{fmt(row.checkout)}</td>
              <td>{row.workhours ?? "—"}</td>
              <td>
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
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

export default AttendanceTable;
