import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const ConfirmationModal = ({
  isOpen,
  title = 'Confirm Transaction',
  amount,
  recipient,
  note,
  onConfirm,
  onCancel,
  loading = false,
  confirmText = 'Confirm & Transfer',
  confirmColor = 'bg-primary hover:bg-primary-hover',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onCancel}
          disabled={loading}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Please review the details before proceeding.</p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700/60 space-y-3 my-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 dark:text-slate-400">Amount:</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white font-mono">
              {formatCurrency(amount)}
            </span>
          </div>

          {recipient && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">Recipient:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-right truncate max-w-[200px]">
                {recipient}
              </span>
            </div>
          )}

          {note && (
            <div className="flex justify-between items-start text-sm">
              <span className="text-slate-500 dark:text-slate-400">Note:</span>
              <span className="text-slate-700 dark:text-slate-300 text-right italic text-xs max-w-[200px] break-words">
                "{note}"
              </span>
            </div>
          )}

          <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Transaction Fee:</span>
            <span className="text-emerald-600 font-semibold">₹0.00 (Free)</span>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 px-4 py-2.5 rounded-xl text-white font-semibold transition-all shadow-md text-sm flex items-center justify-center gap-2 ${confirmColor} ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Processing...
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
