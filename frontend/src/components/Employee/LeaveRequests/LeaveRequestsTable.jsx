import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import React from 'react';
import LeaveRequestCancel from './LeaveRequestCancel';

const headings = ["Leave Type", "Start Date", "End Date", "Reason", "Status", "HR's Remarks", "Actions"];

const statusStyle = {
  rejected: "border border-rose-500/40 bg-rose-500/15 text-rose-400",
  pending:  "border border-amber-500/40 bg-amber-500/15 text-amber-400",
  approved: "border border-emerald-500/40 bg-emerald-500/15 text-emerald-400",
};

const LeaveRequestsTable = ({ allLeaves, setRefreshData }) => {
  const hasRecords = allLeaves?.length > 0 && allLeaves[0]?.id != null;

  return (
    <div className="mt-4 mb-4">
      <div className="overflow-auto max-h-[70vh] rounded-2xl border border-white/10">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/8">
              {headings.map((h, i) => (
                <TableHead key={i} className="text-sm font-semibold text-slate-400 px-5 py-3">
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {!hasRecords ? (
              <TableRow>
                <TableCell colSpan={headings.length} className="px-4 py-8 text-center text-slate-500">
                  No leave records found.
                </TableCell>
              </TableRow>
            ) : (
              allLeaves.map((row, index) => (
                <TableRow key={index} className="border-b border-white/5 hover:bg-white/3">
                  <TableCell className="px-5 py-3 text-slate-200 capitalize">{row.leavetype}</TableCell>
                  <TableCell className="px-5 py-3 text-slate-300">{row.startdate?.split("T")[0]}</TableCell>
                  <TableCell className="px-5 py-3 text-slate-300">{row.enddate?.split("T")[0]}</TableCell>
                  <TableCell className="px-5 py-3 text-slate-400 max-w-[180px] truncate">{row.reason}</TableCell>
                  <TableCell className="px-5 py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyle[row.status] || statusStyle.pending}`}>
                      {row.status}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-3 text-slate-400">{row.hrremarks || "—"}</TableCell>
                  <TableCell className="px-4 py-3">
                    {row.status === "pending" && (
                      <LeaveRequestCancel leaveID={row.id} setRefreshData={setRefreshData} />
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default LeaveRequestsTable;
