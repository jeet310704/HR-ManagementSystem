import React, { useEffect, useState } from "react";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Area, AreaChart,
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import api from "@/lib/api";

const chartConfig = {
  average_rating: {
    label: "Avg Rating",
    color: "#7c3aed",
  },
};

const SkeletonChart = () => (
  <div className="h-64 w-full rounded-2xl bg-white/4 border border-white/8 animate-pulse flex items-center justify-center">
    <span className="text-sm text-slate-500">Loading chart data...</span>
  </div>
);

export function AvgPerformanceChart() {
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const calculateAverage = (ratings) =>
    parseFloat((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2));

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await api.get("/hrDashboard/performance-chart", { withCredentials: true });
        const rawData = response.data.filter((item) => item.average_rating != null);

        const quarterGroups = rawData.reduce((groups, item) => {
          groups[item.quarter] = groups[item.quarter] || [];
          groups[item.quarter].push(parseFloat(item.average_rating));
          return groups;
        }, {});

        setChartData(
          Object.entries(quarterGroups).map(([quarter, ratings]) => ({
            quarter,
            average_rating: calculateAverage(ratings),
          }))
        );
      } catch {
        setError("Failed to load chart data.");
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  if (isLoading) return <SkeletonChart />;
  if (error) return (
    <div className="h-64 w-full rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
      <span className="text-sm text-rose-400">{error}</span>
    </div>
  );

  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
      <ChartContainer config={chartConfig} className="h-56 w-full">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="ratingGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.08)" />
          <XAxis
            dataKey="quarter"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <YAxis
            domain={[0, 5]}
            tickCount={6}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <ChartTooltip
            content={<ChartTooltipContent />}
            cursor={{ stroke: "rgba(124,58,237,0.3)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="average_rating"
            stroke="#7c3aed"
            strokeWidth={2.5}
            fill="url(#ratingGradient)"
            dot={{ r: 4, fill: "#7c3aed", strokeWidth: 2, stroke: "#a855f7" }}
            activeDot={{ r: 6, fill: "#8b5cf6", stroke: "#c4b5fd", strokeWidth: 2 }}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
