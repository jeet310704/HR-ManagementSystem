import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const InsightRow = ({ item }) => {
  const color = item.type === 'warning' ? 'text-red-600' : item.type === 'action' ? 'text-amber-600' : 'text-slate-700';
  return (
    <div className="py-2 border-b last:border-b-0">
      <div className={`text-sm ${color}`}>{item.text}</div>
    </div>
  );
};

const SmallList = ({ title, items, emptyText }) => (
  <div className="mt-4">
    <div className="text-sm text-muted-foreground">{title}</div>
    {items && items.length ? (
      <ul className="mt-2 space-y-2">
        {items.map((it) => (
          <li key={it.employeeid} className="text-sm">{it.name} ({it.present}/{it.days})</li>
        ))}
      </ul>
    ) : (
      <div className="mt-2 text-sm text-muted-foreground">{emptyText}</div>
    )}
  </div>
);

const InsightsPanel = ({ insights = [], lowAttendance = [], leaveOverload = [] }) => {
  return (
    <Card className="p-4 shadow-sm rounded-xl">
      <CardHeader>
        <CardTitle>AI Insights</CardTitle>
      </CardHeader>
      <CardContent>
        {insights && insights.length ? (
          <div>
            {insights.map((ins, idx) => (
              <InsightRow item={ins} key={idx} />
            ))}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">No insights available.</div>
        )}

        <SmallList title="Low attendance (30d)" items={lowAttendance} emptyText="None" />
        <SmallList title="Leave overload" items={leaveOverload} emptyText="None" />
      </CardContent>
    </Card>
  );
};

export default InsightsPanel;
