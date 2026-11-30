import React from 'react';
import { Plus } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const WalletBalanceCard = ({ balance = 0, onFundAccount }) => {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm">
      {/* Decorative subtle organic wavy curve matching Image 1 */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-40 dark:opacity-20">
        <svg viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
          <path
            d="M50 0C120 40 180 20 220 80C260 140 320 120 350 150H350V0H50Z"
            fill="url(#organic-grad)"
          />
          <defs>
            <linearGradient id="organic-grad" x1="50" y1="0" x2="350" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ECEBFA" />
              <stop offset="1" stopColor="#E0E7FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
            YOUR BALANCE
          </span>
          <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            {formatCurrency(balance)}
          </div>
        </div>

        <button
          type="button"
          onClick={onFundAccount}
          className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-2xl bg-[#372AA4] hover:bg-[#2E228F] text-white text-xs font-bold shadow-md shadow-brand-purple/25 hover:shadow-brand-purple/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[3]" />
          Fund account
        </button>
      </div>
    </div>
  );
};
