import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  PlusCircle,
  Search,
  Filter,
  Eye,
  ChevronLeft,
  ChevronRight,
  Inbox
} from 'lucide-react';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export const TransactionTable = ({
  transactions = [],
  onSelectTransaction,
  title = 'Recent Transactions',
  showFilters = true,
  itemsPerPage = 10,
}) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL, TOP_UP, SENT, RECEIVED
  const [currentPage, setCurrentPage] = useState(1);

  // Filter transactions
  const filtered = transactions.filter((tx) => {
    // Search match
    const query = search.toLowerCase();
    const matchRef = (tx.referenceNumber || '').toLowerCase().includes(query);
    const matchName = (tx.counterpartyName || '').toLowerCase().includes(query);
    const matchDesc = (tx.description || '').toLowerCase().includes(query);
    const matchesSearch = matchRef || matchName || matchDesc;

    if (!matchesSearch) return false;

    // Type filter
    if (filterType === 'ALL') return true;
    if (filterType === 'TOP_UP') return tx.transactionType === 'TOP_UP';
    if (filterType === 'SENT') return tx.transactionType === 'TRANSFER' && tx.direction === 'DEBIT';
    if (filterType === 'RECEIVED') return tx.transactionType === 'TRANSFER' && tx.direction === 'CREDIT';

    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total {filtered.length} records found</p>
        </div>

        {showFilters && (
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search reference or user..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 w-48 sm:w-60"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl text-xs">
              {[
                { key: 'ALL', label: 'All' },
                { key: 'RECEIVED', label: 'Received' },
                { key: 'SENT', label: 'Sent' },
                { key: 'TOP_UP', label: 'Top-Ups' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilterType(tab.key);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    filterType === tab.key
                      ? 'bg-white dark:bg-slate-700 text-primary dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        {paginated.length > 0 ? (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Transaction / Type</th>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {paginated.map((tx) => {
                const isCredit = tx.direction === 'CREDIT';
                return (
                  <tr
                    key={tx.id || tx.referenceNumber}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors group cursor-pointer"
                    onClick={() => onSelectTransaction && onSelectTransaction(tx)}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            tx.transactionType === 'TOP_UP'
                              ? 'bg-indigo-50 dark:bg-indigo-950/60 text-primary'
                              : isCredit
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600'
                              : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600'
                          }`}
                        >
                          {tx.transactionType === 'TOP_UP' ? (
                            <PlusCircle className="w-4 h-4" />
                          ) : isCredit ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                            {tx.counterpartyName || 'Simulated Top-Up'}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate max-w-[150px]">
                            {tx.description || tx.transactionType}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {tx.referenceNumber}
                    </td>

                    <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400">
                      {formatDateTime(tx.createdAt)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50">
                        {tx.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono font-bold text-xs sm:text-sm">
                      <span className={isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}>
                        {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTransaction && onSelectTransaction(tx);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Inbox className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">No transactions recorded</h4>
            <p className="text-xs text-slate-400 mt-1">Transactions will appear here once you top-up or transfer money.</p>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
