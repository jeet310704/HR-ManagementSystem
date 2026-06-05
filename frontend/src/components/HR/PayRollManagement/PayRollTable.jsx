import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import axios from "axios";
import PayrollFilterPanel from "./PayrollFilterPanel";

export default function PayrollTable() {
  const [payrollData, setPayrollData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("2025-04");

  const [nameFilter, setNameFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("2025-04");

  const fetchPayroll = () => {
    axios
      .get("http://localhost:3000/api/payroll/employees", {
        params: {
          month: monthFilter,
          name: nameFilter,
          department: departmentFilter !== "all" ? departmentFilter : undefined,
        },
        withCredentials: true,
      })
      .then((res) => {
        setPayrollData(res.data);
      })
      .catch((err) => console.error("Error fetching payroll data:", err));
  };
  useEffect(() => {
    fetchPayroll();
  }, [monthFilter, nameFilter, departmentFilter]);
  

  const handlePayClick = async (employee) => {
    try {
      await axios.post(
        "http://localhost:3000/api/payroll/pay",
        {
          employeeid: employee.employeeid,
          bonus: employee.bonus || 0,
          deductions: employee.deductions || 0,
          month: selectedMonth,
        },
        { withCredentials: true }
      );
      fetchPayroll(); // Refresh data
    } catch (err) {
      console.error("Payment failed", err);
    }
  };

  const getTotalPayroll = () =>
    payrollData.reduce((sum, emp) => sum + Number(emp.netpay || 0), 0).toFixed(2);


  return (
    <div className="space-y-4">
      <PayrollFilterPanel
        nameFilter={nameFilter}
        departmentFilter={departmentFilter}
        monthFilter={monthFilter}
        onNameChange={setNameFilter}
        onDepartmentChange={setDepartmentFilter}
        onMonthChange={(value) => {
          setMonthFilter(value);
          setSelectedMonth(value);
        }}
        onFilter={fetchPayroll}
      />
     

     <div className="dark-table w-full">
       <table style={{ width: "100%" }}>
         <thead>
           <tr>
             {["Employee", "ID", "Department", "Base Salary", "Bonus", "Deductions", "Net Pay", "Status", "Actions"].map((h) => (
               <th key={h}>{h}</th>
             ))}
           </tr>
         </thead>
         <tbody>
           {payrollData.map((emp) => {
             const status = emp.status?.toLowerCase() || "pending";
             return (
               <tr key={emp.employeeid}>
                 <td style={{ color: "#e2e8f0", fontWeight: 500 }}>{emp.name}</td>
                 <td style={{ color: "#64748b", fontSize: "0.75rem" }}>#{emp.employeeid}</td>
                 <td>{emp.department || "—"}</td>
                 <td style={{ color: "#a78bfa" }}>${Number(emp.salary || 0).toLocaleString()}</td>
                 <td style={{ color: "#34d399" }}>+${emp.bonus || 0}</td>
                 <td style={{ color: "#f87171" }}>-${emp.deductions || 0}</td>
                 <td style={{ color: "#e2e8f0", fontWeight: 600 }}>${Number(emp.netpay || 0).toLocaleString()}</td>
                 <td>
                   <span style={{
                     display: "inline-flex", borderRadius: "9999px", padding: "2px 10px",
                     fontSize: "0.72rem", fontWeight: 600, border: "1px solid",
                     ...(status === "paid"
                       ? { background: "rgba(52,211,153,0.15)", borderColor: "rgba(52,211,153,0.3)", color: "#34d399" }
                       : { background: "rgba(251,191,36,0.15)", borderColor: "rgba(251,191,36,0.3)", color: "#fbbf24" })
                   }}>
                     {status === "paid" ? "Paid" : "Pending"}
                   </span>
                 </td>
                 <td>
                   {status !== "paid" && (
                     <Button
                       className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-1.5 h-auto rounded-lg border-0"
                       onClick={() => handlePayClick(emp)}
                     >
                       Pay
                     </Button>
                   )}
                 </td>
               </tr>
             );
           })}
         </tbody>
         <tfoot>
           <tr>
             <td colSpan={6} style={{ textAlign: "right" }}>Total Payroll</td>
             <td>${getTotalPayroll()}</td>
             <td></td><td></td>
           </tr>
         </tfoot>
       </table>
     </div>
    </div>
  );
}
