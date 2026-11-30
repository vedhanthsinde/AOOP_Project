import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { WalletBalanceCard } from '../components/WalletBalanceCard';
import { AnalyticsSplineChart } from '../components/AnalyticsSplineChart';
import { RecentTransactionsPreview } from '../components/RecentTransactionsPreview';
import { QuickTransferCard } from '../components/QuickTransferCard';
import { WalletSummaryCard } from '../components/WalletSummaryCard';
import { SendMoneyModal } from '../components/SendMoneyModal';
import { AddMoneyModal } from '../components/AddMoneyModal';
import { TransactionDetailModal } from '../components/TransactionDetailModal';
import { SmartAssistantPill } from '../components/SmartAssistantPill';
import { useAuth } from '../context/AuthContext';
import { transactionService } from '../services/api';

export const DashboardPage = () => {
  const { wallet, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Modals
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [sendInitialData, setSendInitialData] = useState({});
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);

  // Analytics & Transactions
  const [analytics, setAnalytics] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [analyticsRes, txRes] = await Promise.all([
        transactionService.getDashboardAnalytics(),
        transactionService.getTransactions(),
      ]);

      if (analyticsRes && analyticsRes.data) {
        setAnalytics(analyticsRes.data);
      }
      if (txRes && txRes.data) {
        setTransactions(txRes.data);
      }
    } catch (err) {
      console.warn('Dashboard fetch warning:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleOpenTransfer = (data = {}) => {
    setSendInitialData(data);
    setSendModalOpen(true);
  };

  const handleSelectTransaction = (tx) => {
    setSelectedTx(tx);
    setDetailModalOpen(true);
  };

  const currentBalance = wallet ? wallet.balance : (analytics ? analytics.walletBalance : 24450);
  const totalSent = analytics ? analytics.totalSent : 16800;
  const totalReceived = analytics ? analytics.totalReceived : 31250;

  return (
    <div className="min-h-screen bg-[#F4F6FA] dark:bg-appBg-dark flex transition-colors selection:bg-indigo-100 selection:text-[#372AA4]">
      {/* Sidebar matching Image 1 */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          title="Overview"
        />

        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto pb-24">
          {/* Main Grid: Center (2 cols) & Right (1 col) matching Image 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Center Column (Span 7 or 8) */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {/* 1. YOUR BALANCE Card in Indian Rupee */}
              <WalletBalanceCard
                balance={currentBalance}
                onFundAccount={() => setAddModalOpen(true)}
              />

              {/* 2. Wave Spline Chart Card in Indian Rupee */}
              <AnalyticsSplineChart />

              {/* 3. Recent Transactions Preview List in Indian Rupee */}
              <RecentTransactionsPreview
                transactions={transactions}
                onSelectTransaction={handleSelectTransaction}
              />
            </div>

            {/* Right Column (Span 5 or 4) matching Image 1 */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-6">
              {/* 1. Quick Transfer Card */}
              <QuickTransferCard onOpenTransferModal={handleOpenTransfer} />

              {/* 2. Wallet Summary Card in Indian Rupee */}
              <WalletSummaryCard
                totalSent={totalSent}
                totalReceived={totalReceived}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Floating AI Financial Assistant Pill matching Image 3 bottom bar */}
      <SmartAssistantPill
        balance={currentBalance}
        totalReceived={totalReceived}
        totalSent={totalSent}
      />

      {/* Modals */}
      <SendMoneyModal
        isOpen={sendModalOpen}
        onClose={() => setSendModalOpen(false)}
        initialData={sendInitialData}
        onSuccess={() => fetchDashboardData()}
      />

      <AddMoneyModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={() => fetchDashboardData()}
      />

      <TransactionDetailModal
        isOpen={detailModalOpen}
        transaction={selectedTx}
        onClose={() => setDetailModalOpen(false)}
      />
    </div>
  );
};
