import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AnalyticsChart = ({ sosRequests }) => {
  const chartData = [
    { name: 'Critical', value: sosRequests.filter(r => r.severity === 'critical').length },
    { name: 'High', value: sosRequests.filter(r => r.severity === 'high').length },
    { name: 'Medium', value: sosRequests.filter(r => r.severity === 'medium').length },
  ];

  return (
    <div className="h-64 bg-white rounded-xl border border-slate-100 p-4 shadow-sm relative overflow-hidden">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Severity Analysis</h3>
      </div>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={70}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            <Cell fill="#ef4444" />
            <Cell fill="#f97316" />
            <Cell fill="#3b82f6" />
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px', color: '#fff' }} 
            itemStyle={{ color: '#fff' }} 
          />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle" 
            iconSize={8} 
            wrapperStyle={{ fontSize: '11px', color: '#64748b' }} 
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsChart;