import PayrollSummary from "./PayrollSummary";
import PayrollTable from "./PayrollTable";
import NotificationToast from "./NotificationToast";

const PayrollPage = () => {
  return (
    <div className="content">
      <h1 className="text-2xl font-bold text-white">Payroll Management</h1>
      <PayrollSummary />
      <PayrollTable />
    </div>
  );
};

export default PayrollPage;
