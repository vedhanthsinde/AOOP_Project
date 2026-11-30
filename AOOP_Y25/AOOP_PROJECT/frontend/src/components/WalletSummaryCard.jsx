import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatCompact } from '../utils/formatters';

export const WalletSummaryCard = ({
  totalSent = 16800,
  totalReceived = 31250,
}) => {
  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm space-y-6">
      {/* Header with Chevron matching Image 1 */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Wallet Summary
        </h3>
        <Link
          to="/dashboard/statistics"
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Outcome & Income circular pill stats in Indian Rupee */}
      <div className="grid grid-cols-2 gap-3">
        {/* Outcome */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-full border-2 border-[#FF7A59] text-[#FF7A59] flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Outcome</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white font-sans">
              {formatCurrency(totalSent)}
            </span>
          </div>
        </div>

        {/* Income */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-full border-2 border-[#1E1B4B] dark:border-indigo-400 text-[#1E1B4B] dark:text-indigo-400 flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Income</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white font-sans">
              {formatCurrency(totalReceived)}
            </span>
          </div>
        </div>
      </div>

      {/* Two colorful gradient cards in Indian Rupee */}
      <div className="grid grid-cols-2 gap-3.5">
        {/* Coral Gradient: This Week */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#FF9879] to-[#FF6F61] text-white shadow-md shadow-[#FF6F61]/25 flex flex-col justify-between h-28 relative overflow-hidden">
          <div className="text-[11px] font-bold opacity-90">This Week</div>
          <div>
            <div className="text-2xl font-extrabold font-sans tracking-tight">
              {formatCompact(totalSent > 0 ? totalSent * 0.22 : 3600)} <span className="text-base font-bold">↑</span>
            </div>
            <div className="text-[10px] font-bold opacity-80 mt-0.5">+2.7%</div>
          </div>
        </div>

        {/* Purple/Violet Gradient: This Month */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#857BE8] to-[#5C50D6] text-white shadow-md shadow-[#5C50D6]/25 flex flex-col justify-between h-28 relative overflow-hidden">
          <div className="text-[11px] font-bold opacity-90">This Month</div>
          <div>
            <div className="text-2xl font-extrabold font-sans tracking-tight">
              {formatCompact(totalSent > 0 ? totalSent * 0.42 : 6800)} <span className="text-base font-bold">↓</span>
            </div>
            <div className="text-[10px] font-bold opacity-80 mt-0.5">-4.7%</div>
          </div>
        </div>
      </div>
    </div>
  );
};
