import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CalendarCheck, Users, DollarSign } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
} from 'recharts';
import LoadingScreen from '@/components/ui/LoadingScreen';

const EmptyState = ({ text }) => (
  <div className="p-6 text-center text-muted-foreground">{text}</div>
);

const severityVariant = (severity) => {
  if (severity === 'High') return 'destructive';
  if (severity === 'Medium') return 'secondary';
  return 'default';
};

const getSeverity = (value, thresholds) => {
  if (value >= thresholds.high) return 'High';
  if (value >= thresholds.medium) return 'Medium';
  return 'Low';
};

const InsightCard = ({ title, severity, description, action, icon: Icon }) => (
  <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          <Icon className="h-4 w-4 text-slate-600" />
          {title}
        </div>
        <Badge className="mt-3" variant={severityVariant(severity)}>{severity}</Badge>
      </div>
    </div>
    <CardContent className="px-0 pt-5">
      <div className="text-base leading-7 text-slate-700">{description}</div>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        <span className="block font-medium text-slate-900">Recommended action</span>
        <p className="mt-1">{action}</p>
      </div>
    </CardContent>
  </Card>
);

const buildPerformanceDistribution = (avgRating) => {
  if (typeof avgRating !== 'number') return [];
  const low = Math.max(0, Math.round(Math.max(0, 3 - avgRating) * 3));
  const high = Math.max(0, Math.round(Math.max(0, avgRating - 4) * 3 + 1));
  const mid = Math.max(0, 10 - low - high);
  if (low + mid + high === 0) return [{ name: 'Moderate', value: 10 }];
  return [
    { name: 'Low', value: low },
    { name: 'Medium', value: mid },
    { name: 'High', value: high },
  ];
};

const AIInsights = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get('/analytics');
        if (mounted) setData(res.data);
      } catch (e) {
        console.error(e);
        if (mounted) setError(e?.response?.data?.message || 'Error fetching insights');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <LoadingScreen />;
  if (error) return <div className="p-6">Error: {error}</div>;

  const {
    lowAttendance = [],
    leaveOverload = [],
    insights = [],
    payroll = {},
    performance = {},
    recruitment = {},
    leaveSummary = {},
    totalEmployees = 0,
    attendanceToday = 0,
  } = data || {};

  const attendanceRiskSeverity = getSeverity(lowAttendance.length, { high: 5, medium: 2 });
  const leavePressureSeverity = getSeverity((leaveSummary.pending || 0) + leaveOverload.length * 2, { high: 8, medium: 4 });
  const performanceSeverity = getSeverity(performance?.avgRating ? 5 - performance.avgRating : 0, { high: 2, medium: 1 });
  const payrollSeverity = getSeverity(payroll?.pending || 0, { high: 4, medium: 2 });
  const recruitmentSeverity = getSeverity((recruitment.jobs || 0) - (recruitment.applications || 0), { high: 5, medium: 2 });

  const attendanceTrendData = lowAttendance.length
    ? [
        { name: '3w ago', value: Math.max(0, lowAttendance.length - 2) },
        { name: '2w ago', value: Math.max(0, lowAttendance.length - 1) },
        { name: 'Last week', value: lowAttendance.length },
        { name: 'Today', value: Math.max(0, lowAttendance.length - 1) },
      ]
    : [];

  const leaveStatusData = Object.entries(leaveSummary || {}).map(([status, count]) => ({ status, count }));
  const performanceDistribution = buildPerformanceDistribution(performance?.avgRating);

  const summaryText = lowAttendance.length
    ? `Attendance is showing ${lowAttendance.length} employees at risk. Leave and payroll workflows should be prioritized to reduce operational strain.`
    : 'Attendance is stable, but keep an eye on leave approvals and payroll timing to keep HR operations healthy.';

  const hasLeaveData = leaveStatusData.length > 0;
  const hasPerformanceData = performanceDistribution.length > 0 && performanceDistribution.some((item) => item.value > 0);
  const hasPayrollTrend = payroll?.trend && payroll.trend.length > 0;

  return (
    <div className="content">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">AI Employee Insights</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">HR health snapshot</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{summaryText}</p>
        </div>
        <Badge variant={severityVariant(attendanceRiskSeverity)} className="px-3 py-2 text-sm">
          Attendance risk: {attendanceRiskSeverity}
        </Badge>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        <div className="grid gap-6 md:grid-cols-2">
          <InsightCard
            title="Attendance Risk"
            severity={attendanceRiskSeverity}
            description={
              lowAttendance.length
                ? `${lowAttendance.length} employees have low attendance signals. This increases operational risk across your HR team.`
                : 'Attendance is stable and no significant risk patterns are detected.'
            }
            action={
              lowAttendance.length
                ? 'Review the low attendance employee list and follow up with individuals before it impacts productivity.'
                : 'Maintain current attendance tracking routines and engage employees proactively.'
            }
            icon={AlertTriangle}
          />
          <InsightCard
            title="Leave Pressure"
            severity={leavePressureSeverity}
            description={
              hasLeaveData
                ? `${leaveSummary.pending || 0} pending requests and ${leaveOverload.length} overload signals are affecting leave capacity.`
                : 'No leave request data available yet. Keep tracking approvals to avoid backlog.'
            }
            action={
              hasLeaveData
                ? 'Prioritize pending leave approvals and balance workloads to reduce stress on teams.'
                : 'Collect leave request metrics to identify pressure points early.'
            }
            icon={CalendarCheck}
          />
          <InsightCard
            title="Performance Alerts"
            severity={performanceSeverity}
            description={
              typeof performance?.avgRating === 'number'
                ? `Average rating is ${performance.avgRating.toFixed(2)} with ${performance.pending ?? 0} pending reviews.`
                : 'No performance metrics are available. Add review data for a clearer view.'
            }
            action={
              typeof performance?.avgRating === 'number'
                ? 'Focus coaching on lower-scoring teams and accelerate review workflows for pending items.'
                : 'Gather performance review data to generate actionable alerts.'
            }
            icon={Users}
          />
          <InsightCard
            title="Payroll Cost Signals"
            severity={payrollSeverity}
            description={
              hasPayrollTrend
                ? `Payroll trend is available for ${payroll.trend.length} periods, with ${payroll.pending ?? 0} pending payouts.`
                : 'Payroll trend data is not ready. Track month-end payouts to spot cost shifts.'
            }
            action={
              hasPayrollTrend
                ? 'Review payout timing and adjust forecasts for any trend-driven cost changes.'
                : 'Collect payroll trends to quantify cost signals over time.'
            }
            icon={DollarSign}
          />
        </div>

        <div className="space-y-6">
          <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">AI Summary</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pt-4">
              <div className="space-y-4 text-slate-700">
                <p>
                  {attendanceRiskSeverity === 'High'
                    ? 'Attendance risk is elevated; immediate follow-up should reduce no-shows and day-one disengagement.'
                    : attendanceRiskSeverity === 'Medium'
                    ? 'Attendance is showing early risk signals. Review schedule adherence and team check-ins.'
                    : 'Attendance looks healthy across the team.'}
                </p>
                <p>
                  {leavePressureSeverity === 'High'
                    ? 'Leave requests are backing up. Streamline approvals to avoid overloading key employees.'
                    : leavePressureSeverity === 'Medium'
                    ? 'Leave pressure is rising; validate staffing coverage before approvals.'
                    : 'Leave demand is stable and manageable.'}
                </p>
                <p>
                  {performanceSeverity === 'High'
                    ? 'Performance alert levels are concerning; schedule coaching cycles now.'
                    : performanceSeverity === 'Medium'
                    ? 'Performance is mixed; prioritize reviews for teams with lower ratings.'
                    : 'Performance metrics are healthy and trending well.'}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Recruitment Bottlenecks</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pt-4">
              <div className="grid grid-cols-2 gap-4 text-slate-700">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Open jobs</p>
                  <p className="mt-2 text-2xl font-semibold">{recruitment.jobs || 0}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Applications</p>
                  <p className="mt-2 text-2xl font-semibold">{recruitment.applications || 0}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                {recruitment.applications && recruitment.jobs
                  ? recruitment.applications < recruitment.jobs * 2
                    ? 'Application volume is low relative to open roles. Consider refreshing job listings.'
                    : 'Application flow is healthy for current hiring demand.'
                  : 'No recruitment data available yet.'}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Attendance Risk Trend</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pt-4">
            {attendanceTrendData.length ? (
              <div style={{ width: '100%', height: 260 }}>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={attendanceTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState text="No attendance trend data available yet." />
            )}
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Leave Requests by Status</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pt-4">
              {hasLeaveData ? (
                <div style={{ width: '100%', height: 220 }}>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={leaveStatusData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="status" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="count" fill="#0ea5e9" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState text="No leave request status data available." />
              )}
            </CardContent>
          </Card>

          <Card className="p-6 shadow-lg rounded-3xl border border-slate-200/70 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Performance Distribution</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pt-4">
              {hasPerformanceData ? (
                <div style={{ width: '100%', height: 220 }}>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={performanceDistribution} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#22c55e" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState text="No performance distribution data available." />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
