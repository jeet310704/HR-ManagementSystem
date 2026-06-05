import React from 'react';
import RecruitmentJobView from './RecruitmentJobView';
import RecruitmentJobEdit from './RecruitmentJobEdit';
import RecruitmentJobDelete from './RecruitmentJobDelete';

const RecruitmentTable = ({ allJobs, setRefresh, refresh }) => (
  <div className="dark-table w-full">
    <table style={{ width: "100%" }}>
      <thead>
        <tr>
          {["ID", "Job Title", "Date Posted", "Applicants", "Openings", "Deadline", "Actions"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {allJobs.length === 0 ? (
          <tr><td colSpan={7} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No jobs posted yet.</td></tr>
        ) : (
          allJobs.map((job) => (
            <tr key={job.id}>
              <td className="text-slate-500 text-xs">#{job.id}</td>
              <td className="font-medium text-slate-200">{job.title}</td>
              <td>{new Date(job.created_at).toLocaleDateString()}</td>
              <td>
                <span className="inline-flex rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 text-xs text-violet-300">
                  {job.application_count} applicant{job.application_count !== 1 ? "s" : ""}
                </span>
              </td>
              <td>
                <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  job.openings > 0
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                    : "bg-slate-500/15 border-slate-500/30 text-slate-500"
                }`}>
                  {job.openings} open
                </span>
              </td>
              <td>{new Date(job.deadline).toLocaleDateString()}</td>
              <td>
                <div className="flex gap-2">
                  <RecruitmentJobView job={job} setRefresh={setRefresh} refresh={refresh} />
                  <RecruitmentJobEdit job={job} setRefresh={setRefresh} />
                  <RecruitmentJobDelete id={job.id} setRefresh={setRefresh} />
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default RecruitmentTable;
