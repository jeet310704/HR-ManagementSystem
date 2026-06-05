import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid, Legend } from 'recharts';
import InsightsPanel from './InsightsPanel';
import LoadingScreen from '@/components/ui/LoadingScreen';

const StatCard = ({ title, value }) => (
  <Card className="p-4 shadow-sm rounded-xl">
    <CardHeader>
      <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-semibold">{value}</div>
    </CardContent>
  </Card>
);

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAnalytics() {
      setLoading(true);
      try {
        const res = await api.get('/analytics');
        setData(res.data);
      } catch (e) {
        console.error(e);
        setError(e?.response?.data?.message || 'Error fetching analytics');
      } finally {
        setLoading(false);
      }
    }
    fetchAnalytics();
  }, []);

  if (loading) return <LoadingScreen />;
  if (error) return <div className="p-6">Error: {error}</div>;

  const { totalEmployees, attendanceToday, leaveSummary, payroll, performance, recruitment, insights } = data;

  return (
    <div className="content">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">HR Analytics</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <StatCard title="Total Employees" value={totalEmployees} />
        <StatCard title="Checked in Today" value={attendanceToday} />
        <StatCard title="Pending Leaves" value={leaveSummary?.pending || 0} />
        <StatCard title="Payroll Pending" value={payroll?.pending || 0} />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-4 shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle>Payroll Trend (last months)</CardTitle>
            </CardHeader>
            <CardContent>
              {payroll?.trend?.length ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={payroll.trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="p-6 text-center text-muted-foreground">No payroll trend data</div>
              )}
            </CardContent>
          </Card>

          <Card className="p-4 mt-4 shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle>Recruitment Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Jobs</div>
                  <div className="text-lg font-semibold">{recruitment.jobs}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Candidates</div>
                  <div className="text-lg font-semibold">{recruitment.candidates}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Applications</div>
                  <div className="text-lg font-semibold">{recruitment.applications}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <InsightsPanel insights={insights} lowAttendance={data.lowAttendance} leaveOverload={data.leaveOverload} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
