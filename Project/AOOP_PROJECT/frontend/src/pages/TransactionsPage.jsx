import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Download,
  RotateCw,
  MoreVertical,
  CheckSquare,
  Square,
  Eye,
  Printer,
  Calendar,
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { TransactionDetailModal } from '../components/TransactionDetailModal';
import { SmartAssistantPill } from '../components/SmartAssistantPill';
import { transactionService } from '../services/api';
import { formatCurrency, formatDateTime } from '../utils/formatters';
import { exportTransactionsToCSV, printTransactionReceipt } from '../utils/exportReceipt';
import { useAuth } from '../context/AuthContext';

export const TransactionsPage = () => {
  const { wallet } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters and search matching Image 3
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('date-desc');
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Modal
  const [selectedTx, setSelectedTx] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await transactionService.getTransactions();
      if (res && res.data) {
        setTransactions(res.data);
      }
    } catch (err) {
      console.warn('Failed to load transactions:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Filter & Sort
  const filtered = transactions.filter((tx) => {
    const q = search.toLowerCase();
    const matchSearch =
      (tx.referenceNumber || '').toLowerCase().includes(q) ||
      (tx.counterpartyName || '').toLowerCase().includes(q) ||
      (tx.description || '').toLowerCase().includes(q);

    if (!matchSearch) return false;

    if (statusFilter !== 'ALL' && tx.status !== statusFilter) return false;
    if (typeFilter !== 'ALL' && tx.transactionType !== typeFilter) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === 'date-asc') return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortBy === 'amount-desc') return parseFloat(b.amount) - parseFloat(a.amount);
    if (sortBy === 'amount-asc') return parseFloat(a.amount) - parseFloat(b.amount);
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelectAll = () => {
    if (selectedIds.size === paginated.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginated.map((t) => t.id || t.referenceNumber)));
    }
  };

  const toggleSelectRow = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleExport = () => {
    exportTransactionsToCSV(filtered, 'SmartPay_Ledger_Transactions.csv');
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] dark:bg-appBg-dark flex transition-colors selection:bg-indigo-100 selection:text-[#372AA4]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          title="Transactions"
        />

        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto pb-24">
          {/* Top Subheader matching Image 3: Breadcrumb + Reload */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span>Transactions</span>
                <span>•</span>
                <span className="text-slate-500">Updated just now</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
                Transactions Ledger
              </h2>
            </div>

            <button
              onClick={fetchTransactions}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm"
            >
              <RotateCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Reload
            </button>
          </div>

          {/* Search, Filter, Sort, Export Bar matching Image 3 */}
          <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Search Bar matching Image 3 */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search transactions by reference or name..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#372AA4]/20"
                />
              </div>

              {/* Action Buttons matching Image 3 */}
              <div className="flex items-center gap-2">
                {/* Filter Selector */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="ALL">Status: All</option>
                  <option value="SUCCESS">Success</option>
                  <option value="PENDING">Pending</option>
                  <option value="FAILED">Failed</option>
                </select>

                {/* Sort Selector */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="amount-desc">Highest Amount</option>
                  <option value="amount-asc">Lowest Amount</option>
                </select>

                {/* Purple Export Pill Button matching Image 3 */}
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold shadow-md shadow-purple-600/25 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>
            </div>

            {/* High-density fintech table matching Image 3 */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3 w-10">
                      <input
                        type="checkbox"
                        checked={paginated.length > 0 && selectedIds.size === paginated.length}
                        onChange={toggleSelectAll}
                        className="rounded text-indigo-600 focus:ring-0 cursor-pointer"
                      />
                    </th>
                    <th className="py-3 px-3">Customer ID</th>
                    <th className="py-3 px-3">Date & Time</th>
                    <th className="py-3 px-3">Type</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Payment Method</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paginated.length > 0 ? (
                    paginated.map((tx, idx) => {
                      const isCredit = tx.direction === 'CREDIT';
                      const rowId = tx.id || tx.referenceNumber;
                      const isSelected = selectedIds.has(rowId);
                      const customerName = tx.counterpartyName || 'SmartPay User';
                      const customerIdCode = `CI-D${(tx.id || idx * 17 + 801490)}`;

                      return (
                        <tr
                          key={rowId}
                          onClick={() => {
                            setSelectedTx(tx);
                            setDetailModalOpen(true);
                          }}
                          className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group ${
                            isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                          }`}
                        >
                          <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectRow(rowId)}
                              className="rounded text-indigo-600 focus:ring-0 cursor-pointer"
                            />
                          </td>

                          {/* Customer ID + Avatar matching Image 3 */}
                          <td className="py-3.5 px-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full overflow-hidden bg-amber-100 shrink-0">
                                <img
                                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(customerName)}&backgroundColor=ffdfbf`}
                                  alt="Avatar"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <span className="font-bold text-slate-800 dark:text-slate-200 block text-xs">
                                  {customerIdCode}
                                </span>
                                <span className="text-[10px] text-slate-400 truncate max-w-[120px] block">
                                  {customerName}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Date & Time matching Image 3: 01-03-2026 • 07:00 PM */}
                          <td className="py-3.5 px-3 font-medium text-slate-600 dark:text-slate-300">
                            {formatDateTime(tx.createdAt)}
                          </td>

                          {/* Type Pill with colored badge matching Image 3 */}
                          <td className="py-3.5 px-3">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  tx.transactionType === 'TOP_UP'
                                    ? 'bg-purple-500'
                                    : isCredit
                                    ? 'bg-emerald-500'
                                    : 'bg-rose-500'
                                }`}
                              />
                              {tx.transactionType === 'TOP_UP' ? 'Top-Up' : isCredit ? 'Receive' : 'Send Money'}
                            </span>
                          </td>

                          {/* Amount */}
                          <td className="py-3.5 px-3 font-extrabold text-slate-900 dark:text-white font-sans text-xs">
                            {formatCurrency(tx.amount)}
                          </td>

                          {/* Status Pill matching Image 3 (Success in green, Pending in amber, etc.) */}
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                tx.status === 'SUCCESS'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : tx.status === 'PENDING'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                              }`}
                            >
                              {tx.status === 'SUCCESS' ? 'Success' : tx.status}
                            </span>
                          </td>

                          {/* Payment Method matching Image 3 */}
                          <td className="py-3.5 px-3">
                            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium text-xs">
                              <span className="w-2 h-2 rounded-full bg-blue-500" />
                              {tx.transactionType === 'TOP_UP' ? 'Simulated Bank' : 'SmartPay Wallet'}
                            </span>
                          </td>

                          {/* Action Button */}
                          <td className="py-3.5 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedTx(tx);
                                setDetailModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-400">
                        No transactions found matching your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom bar matching Image 3: Viewing X of Y results + Pagination */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <span>
                Viewing {paginated.length} of {filtered.length} results
              </span>

              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
                  >
                    &lt;
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                        currentPage === i + 1
                          ? 'bg-[#372AA4] text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
                  >
                    &gt;
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <SmartAssistantPill
        balance={wallet?.balance || 24450}
        totalReceived={31250}
        totalSent={16800}
      />

      <TransactionDetailModal
        isOpen={detailModalOpen}
        transaction={selectedTx}
        onClose={() => setDetailModalOpen(false)}
      />
    </div>
  );
};
