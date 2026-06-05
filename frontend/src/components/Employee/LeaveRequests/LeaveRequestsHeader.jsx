import LeaveRequestDialog from './LeaveRequestDialog';

const LeaveRequestsHeader = ({ setRefreshData }) => (
  <div className="flex justify-between items-center gap-4 flex-wrap">
    <h1 className="text-2xl font-bold text-white">Leave Requests</h1>
    <LeaveRequestDialog setRefreshData={setRefreshData} />
  </div>
);

export default LeaveRequestsHeader;
