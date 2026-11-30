import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { AnalyticsSplineChart } from '../components/AnalyticsSplineChart';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

export const StatisticsPage = () => {
  const { wallet } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categoryData = [
    { name: 'Online Food & Dining', value: 3450, color: '#FF7A59' },
    { name: 'Project Payments', value: 8900, color: '#372AA4' },
    { name: 'Online Shopping', value: 2400, color: '#5C50D6' },
    { name: 'Coffee & Reimbursements', value: 1250, color: '#2ED573' },
    { name: 'Utilities & Bills', value: 800, color: '#FFA502' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FA] dark:bg-appBg-dark flex transition-colors selection:bg-indigo-100 selection:text-[#372AA4]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          title="Financial Statistics"
        />

        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto pb-24">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Cashflow & Spending Analytics
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Deep dive into your money in, money out, and spending distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Top Large Spline Chart */}
            <div className="lg:col-span-12">
              <AnalyticsSplineChart />
            </div>

            {/* Spending Categories Breakdown */}
            <div className="lg:col-span-6 bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                Spending by Category
              </h3>

              <div className="h-56 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="flex justify-between items-center">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">
                      {formatCurrency(cat.value, currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Income vs Outcome Summary Card */}
            <div className="lg:col-span-6 bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Monthly Growth Projections
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Automated forecast based on recent transaction velocity.
                </p>
              </div>

              <div className="my-6 space-y-4">
                <div className="p-4 rounded-2xl bg-[#ECEBFA] dark:bg-brand-900/30 text-xs">
                  <span className="font-bold text-[#372AA4] dark:text-indigo-400 block mb-1">
                    Positive Net Cashflow
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    Your income exceeds your expenses by 46.2% this quarter. Total savings accumulation is positive.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                    <span className="text-[11px] text-slate-400 font-semibold block">Average Transfer</span>
                    <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                      {formatCurrency(1450, currency)}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                    <span className="text-[11px] text-slate-400 font-semibold block">Max Single Inflow</span>
                    <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                      {formatCurrency(15000, currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                Ledger statistics updated automatically after each atomic database transfer.
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
