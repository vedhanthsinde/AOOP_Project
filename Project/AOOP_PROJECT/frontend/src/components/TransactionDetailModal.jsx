import React from 'react';
import { X, Printer, ArrowDownLeft, ArrowUpRight, PlusCircle, ShieldCheck } from 'lucide-react';
import { formatCurrency, formatDateTime } from '../utils/formatters';
import { printTransactionReceipt } from '../utils/exportReceipt';

export const TransactionDetailModal = ({ isOpen, transaction, onClose }) => {
  if (!isOpen || !transaction) return null;

  const isCredit = transaction.direction === 'CREDIT';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700/80 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              transaction.transactionType === 'TOP_UP'
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-primary border border-indigo-200 dark:border-indigo-800'
                : isCredit
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 border border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 border border-rose-200 dark:border-rose-800'
            }`}
          >
            {transaction.transactionType === 'TOP_UP' ? (
              <PlusCircle className="w-6 h-6" />
            ) : isCredit ? (
              <ArrowDownLeft className="w-6 h-6" />
            ) : (
              <ArrowUpRight className="w-6 h-6" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Transaction Details</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Reference: {transaction.referenceNumber}</p>
          </div>
        </div>

        <div className="text-center py-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/70 dark:border-slate-700/60 mb-6">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount Transferred</span>
          <div className={`text-3xl font-extrabold mt-1 font-mono ${isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
            {isCredit ? '+' : '-'}{formatCurrency(transaction.amount)}
          </div>
          <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {transaction.status}
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400">Counterparty</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {transaction.counterpartyName || 'Simulated Top-Up'}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400">Date & Timestamp</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {formatDateTime(transaction.createdAt)}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400">Sender Wallet</span>
            <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
              {transaction.senderWalletNumber || 'External Bank / Top-Up'}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400">Receiver Wallet</span>
            <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
              {transaction.receiverWalletNumber || '-'}
            </span>
          </div>

          <div className="flex justify-between items-start py-2">
            <span className="text-slate-500 dark:text-slate-400">Description / Note</span>
            <span className="font-medium text-slate-700 dark:text-slate-300 text-right max-w-[220px] break-words">
              {transaction.description || 'No memo attached'}
            </span>
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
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
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
