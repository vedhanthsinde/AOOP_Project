import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-lg text-xs">
        <p className="font-bold text-slate-800 dark:text-slate-100 mb-1.5">{label}</p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center gap-2 my-1">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-500 dark:text-slate-400 capitalize">{entry.name}:</span>
            <span className="font-semibold text-slate-900 dark:text-white font-mono">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsCharts = ({ monthlyTrends = [], totalReceived = 0, totalSent = 0 }) => {
  // Data for Income vs Expense Pie Chart
  const pieData = [
    { name: 'Money Received', value: parseFloat(totalReceived) || 0, color: '#10B981' },
    { name: 'Money Sent', value: parseFloat(totalSent) || 0, color: '#635BFF' },
  ].filter(item => item.value > 0);

  // Fallback if no transactions yet
  const chartData = monthlyTrends && monthlyTrends.length > 0 ? monthlyTrends : [
    { month: 'Jun', moneyIn: 0, moneyOut: 0 },
    { month: 'Jul', moneyIn: 0, moneyOut: 0 },
    { month: 'Aug', moneyIn: 0, moneyOut: 0 },
    { month: 'Sep', moneyIn: 0, moneyOut: 0 },
    { month: 'Oct', moneyIn: 0, moneyOut: 0 },
    { month: 'Nov', moneyIn: 0, moneyOut: 0 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Monthly Cash Flow Bar Chart */}
      <div className="lg:col-span-2 bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Cash Flow Analytics</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Monthly breakdown of funds deposited and sent</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Money In
            </span>
            <span className="flex items-center gap-1.5 text-primary">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Money Out
            </span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#64748B' }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: '#64748B' }}
                tickFormatter={(val) => `₹${val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="moneyIn" name="Money In" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={32} />
              <Bar dataKey="moneyOut" name="Money Out" fill="#635BFF" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Income vs Expense Ratio */}
      <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Volume Breakdown</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Ratio of total incoming vs outgoing money</p>
        </div>

        <div className="h-48 w-full my-auto flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center text-xs text-slate-400">
              No transaction volume recorded yet.
            </div>
          )}
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Received
            </span>
            <span className="font-bold text-slate-900 dark:text-white font-mono">
              {formatCurrency(totalReceived)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Sent
            </span>
            <span className="font-bold text-slate-900 dark:text-white font-mono">
              {formatCurrency(totalSent)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
