import React, { useEffect } from 'react';
import { CheckCircle2, Printer, X, ArrowRight, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency, formatDateTime } from '../utils/formatters';
import { printTransactionReceipt } from '../utils/exportReceipt';

export const ReceiptModal = ({ isOpen, transaction, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      // Trigger fintech celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#635BFF', '#10B981', '#8B5CF6'],
        });
      } catch (e) {
        // Safe fallback
      }
    }
  }, [isOpen]);

  if (!isOpen || !transaction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/80 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Transaction Successful</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Payment processed and balance updated</p>
          <div className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
            {formatCurrency(transaction.amount)}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-700/60 space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">Reference Number</span>
            <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
              {transaction.referenceNumber}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">Date & Time</span>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {formatDateTime(transaction.createdAt)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">Type</span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {transaction.transactionType}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">Counterparty</span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {transaction.counterpartyName || 'Simulated Top-Up'}
            </span>
          </div>

          {transaction.description && (
            <div className="flex justify-between items-start pt-1 border-t border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500 dark:text-slate-400">Note</span>
              <span className="text-xs text-slate-700 dark:text-slate-300 text-right max-w-[200px] break-words">
                {transaction.description}
              </span>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={() => printTransactionReceipt(transaction)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            Print Receipt
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold transition-all shadow-md shadow-primary/20 text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
