import React from "react";
import DeleteEmployee from "./DeleteEmployee";
import EditEmployeeForm from "./EditEmployeeForm";

const EmployeeTable = ({ allEmployees, setIsLoading, setRefresh }) => {
  return (
    <div className="dark-table w-full">
      <table>
        <thead>
          <tr>
            {["Name", "Email", "Department", "Job Title", "Start Date", "Category", "Salary", "Gender", "Actions"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allEmployees.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>
                No employees found.
              </td>
            </tr>
          ) : (
            allEmployees.map((row, i) => (
              <tr key={i}>
                <td className="font-medium text-slate-200">{row.name}</td>
                <td>{row.email}</td>
                <td>{row.department || <span className="text-slate-600">—</span>}</td>
                <td>{row.jobtitle || <span className="text-slate-600">—</span>}</td>
                <td>{row.startdate ? new Date(row.startdate).toLocaleDateString() : "—"}</td>
                <td>
                  {row.employmenttype ? (
                    <span className="inline-flex rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 text-xs font-medium text-violet-300">
                      {row.employmenttype}
                    </span>
                  ) : <span className="text-slate-600">—</span>}
                </td>
                <td className="font-medium text-emerald-400">
                  {row.salary ? `$${Number(row.salary).toLocaleString()}` : "—"}
                </td>
                <td>{row.gender || <span className="text-slate-600">—</span>}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <EditEmployeeForm data={row} setIsLoading={setIsLoading} setRefresh={setRefresh} />
                    <DeleteEmployee userID={row.userid} setIsLoading={setIsLoading} setRefresh={setRefresh} />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
