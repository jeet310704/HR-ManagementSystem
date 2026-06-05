import React from "react";
import PerformanceReviewDelete from "./PerformanceReviewDelete";
import PerformanceReviewDetailed from "./PerformanceReviewDetailed";
import PerformanceReviewEdit from "./PerformanceReviewEdit";

const stars = (n) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));

const statusStyle = {
  completed: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
  pending:   "bg-amber-500/15 border-amber-500/30 text-amber-400",
  draft:     "bg-slate-500/15 border-slate-500/30 text-slate-400",
};

const PerformanceEvaluationTable = ({ allPerformanceReviews, setRefreshData }) => {
  const rows = allPerformanceReviews.filter((r) => r.id);
  return (
    <div className="dark-table w-full">
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            {["Employee", "Period", "Reviewer", "Rating", "Date", "Status", "Actions"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={7} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No performance reviews yet.</td></tr>
          ) : (
            rows.map((r) => {
              const st = r.status?.replace(/_/g, " ") || "pending";
              return (
                <tr key={r.id}>
                  <td className="font-medium text-slate-200">{r.name}</td>
                  <td>{r.period}</td>
                  <td>{r.reviewer}</td>
                  <td>
                    <span className="text-amber-400 font-mono text-xs tracking-widest">{stars(r.rating || 0)}</span>
                    <span className="ml-1.5 text-slate-400 text-xs">{r.rating || "—"}</span>
                  </td>
                  <td>{r.reviewed_at ? new Date(r.reviewed_at).toLocaleDateString() : "—"}</td>
                  <td>
                    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyle[r.status] || statusStyle.pending}`}>
                      {st}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <PerformanceReviewDetailed review={r} />
                      <PerformanceReviewEdit review={r} setRefreshData={setRefreshData} />
                      <PerformanceReviewDelete id={r.id} setRefreshData={setRefreshData} />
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

export default PerformanceEvaluationTable;
