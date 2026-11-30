import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Send, History, User } from 'lucide-react';

export const QuickActions = () => {
  const actions = [
    {
      label: 'Add Money',
      desc: 'Instant top-up',
      to: '/dashboard/add-money',
      icon: PlusCircle,
      color: 'bg-indigo-50 text-primary dark:bg-indigo-950/50 dark:text-indigo-400 group-hover:bg-primary group-hover:text-white',
    },
    {
      label: 'Send Money',
      desc: 'P2P transfer',
      to: '/dashboard/send-money',
      icon: Send,
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
    },
    {
      label: 'History',
      desc: 'All records',
      to: '/dashboard/transactions',
      icon: History,
      color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white',
    },
    {
      label: 'Profile',
      desc: 'Security & details',
      to: '/dashboard/profile',
      icon: User,
      color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 group-hover:bg-slate-800 dark:group-hover:bg-slate-200 group-hover:text-white dark:group-hover:text-slate-900',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
      {actions.map((act) => {
        const Icon = act.icon;
        return (
          <Link
            key={act.label}
            to={act.to}
            className="group flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 hover:border-primary/40 dark:hover:border-primary/40 shadow-sm hover:shadow-md transition-all text-center"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2.5 transition-colors duration-200 ${act.color}`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
              {act.label}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {act.desc}
            </span>
          </Link>
        );
      })}
    </div>
  );
};
