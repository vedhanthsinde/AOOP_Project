import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { formatCurrency, formatRelativeTime, formatDateTime } from '../utils/formatters';

export const RecentTransactionsPreview = ({ transactions = [], onSelectTransaction }) => {
  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Transactions
        </h3>
        <Link
          to="/dashboard/transactions"
          className="text-xs font-bold text-slate-400 hover:text-[#372AA4] dark:hover:text-indigo-400 transition-colors"
        >
          See All &gt;
        </Link>
      </div>

      <div className="space-y-4">
        {transactions.length > 0 ? (
          transactions.slice(0, 4).map((tx) => {
            const isCredit = tx.direction === 'CREDIT';
            const counterparty = tx.counterpartyName || 'SmartPay User';
            const title = isCredit ? `Received from ${counterparty}` : `Transfer to ${counterparty}`;

            return (
              <div
                key={tx.id || tx.referenceNumber}
                onClick={() => onSelectTransaction && onSelectTransaction(tx)}
                className="flex items-center justify-between p-2 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  {/* Circular badge matching Image 1 */}
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      isCredit
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-500'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-500'
                    }`}
                  >
                    {isCredit ? (
                      <Plus className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <Minus className="w-4 h-4 stroke-[3]" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#372AA4] dark:group-hover:text-indigo-400 transition-colors">
                      {title}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {tx.description || (isCredit ? 'Wallet top-up / credit' : 'UPI / Online payment')} • {formatRelativeTime(tx.createdAt) || formatDateTime(tx.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white font-sans">
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-6 text-xs text-slate-400">
            No transactions yet. Click "Fund account" to top up!
          </div>
        )}
      </div>

      <div className="flex justify-center pt-3 border-t border-slate-100 dark:border-slate-800 mt-4">
        <Link
          to="/dashboard/transactions"
          className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <ChevronDown className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
