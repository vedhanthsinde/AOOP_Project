import React from 'react';

export const StatCard = ({ title, amount, subtitle, icon: Icon, iconBg = 'bg-primary/10 text-primary', trend }) => {
  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>
      <div className="mt-3">
        <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
          {amount}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
