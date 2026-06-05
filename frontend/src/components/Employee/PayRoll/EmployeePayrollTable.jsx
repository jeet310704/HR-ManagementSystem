import { useEffect, useState } from "react";
import axios from "axios";

export default function EmployeePayrollTable() {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/payroll/employee/payrolls", { withCredentials: true })
      .then((res) => setPayrolls(res.data))
      .catch((err) => console.error("Failed to fetch payrolls:", err));
  }, []);

  return (
    <div className="dark-table w-full">
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            {["Month", "Base Salary", "Bonus", "Deductions", "Net Pay", "Status"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {payrolls.length === 0 ? (
            <tr><td colSpan={6} style={{ textAlign: "center", color: "#64748b", padding: "2rem" }}>No payroll records yet.</td></tr>
          ) : (
            payrolls.map((p, i) => {
              const status = p.status?.toLowerCase() || "pending";
              return (
                <tr key={i}>
                  <td className="font-medium text-slate-200">
                    {new Date(p.month).toLocaleString("default", { month: "long", year: "numeric" })}
                  </td>
                  <td style={{ color: "#a78bfa" }}>${Number(p.base_salary || 0).toLocaleString()}</td>
                  <td style={{ color: "#34d399" }}>+${p.bonus || 0}</td>
                  <td style={{ color: "#f87171" }}>-${p.deductions || 0}</td>
                  <td style={{ color: "#e2e8f0", fontWeight: 600 }}>${Number(p.net_pay || 0).toLocaleString()}</td>
                  <td>
                    <span style={{
                      display: "inline-flex", borderRadius: "9999px", padding: "2px 10px",
                      fontSize: "0.72rem", fontWeight: 600, border: "1px solid",
                      ...(status === "paid"
                        ? { background: "rgba(52,211,153,0.15)", borderColor: "rgba(52,211,153,0.3)", color: "#34d399" }
                        : { background: "rgba(251,191,36,0.15)", borderColor: "rgba(251,191,36,0.3)", color: "#fbbf24" })
                    }}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
