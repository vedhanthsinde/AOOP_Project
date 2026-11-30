import React, { useState } from 'react';
import { CreditCard, Shield, Lock, Eye, EyeOff, Plus, CheckCircle2, Sliders, Smartphone } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';

export const CardsPage = () => {
  const { user, wallet } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [showFullNumber, setShowFullNumber] = useState(false);
  const [monthlyLimit, setMonthlyLimit] = useState(50000);
  const [activeCard, setActiveCard] = useState('primary');

  const cardHolder = user?.fullName || 'Alice Smith';
  const rawNumber = wallet?.walletNumber ? `6071 8901 ${wallet.walletNumber.replace(/[^0-9]/g, '').slice(0, 8) || '2456 7890'}` : '6071 8901 2456 7890';
  const displayNumber = showFullNumber ? rawNumber : '•••• •••• •••• ' + rawNumber.slice(-4);

  return (
    <div className="min-h-screen bg-[#F4F6FA] dark:bg-appBg-dark flex transition-colors selection:bg-indigo-100 selection:text-[#372AA4]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          title="Virtual RuPay Cards"
        />

        <main className="flex-1 p-4 sm:p-8 space-y-8 max-w-7xl w-full mx-auto pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive 3D Card Display */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Click card to flip & view CVV
              </div>

              {/* 3D Flip Card Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer perspective-1000 w-full max-w-md mx-auto h-56 sm:h-64 transition-transform duration-500 transform hover:scale-[1.02]"
              >
                <div
                  className={`relative w-full h-full rounded-3xl p-7 text-white shadow-2xl transition-all duration-500 overflow-hidden ${
                    isFrozen
                      ? 'bg-slate-700 opacity-90 grayscale'
                      : activeCard === 'primary'
                      ? 'bg-gradient-to-tr from-[#1E1B4B] via-[#372AA4] to-[#4F46E5]'
                      : 'bg-gradient-to-tr from-[#111827] via-[#1F2937] to-[#374151]'
                  }`}
                >
                  {/* Frosted overlay if frozen */}
                  {isFrozen && (
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30">
                      <div className="px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs flex items-center gap-2">
                        <Lock className="w-4 h-4 text-rose-300" />
                        CARD TEMPORARILY FROZEN
                      </div>
                    </div>
                  )}

                  {!isFlipped ? (
                    /* Front of Card */
                    <div className="flex flex-col justify-between h-full relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="font-extrabold text-base tracking-tight text-white/90">
                          Smart<span className="text-indigo-300">Pay</span>
                        </span>
                        <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-white/20">
                          RuPay Platinum
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="font-mono text-xl sm:text-2xl font-bold tracking-wider">
                          {displayNumber}
                        </div>
                        <div className="flex items-center gap-4 text-[10px] text-white/70">
                          <span>VALID THRU: 08/29</span>
                          <span>CVV: •••</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-white/60 block">Cardholder</span>
                          <span className="text-sm font-bold capitalize">{cardHolder}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-extrabold italic text-base tracking-wider bg-white/10 px-2 py-0.5 rounded-md">
                          <span>RuPay</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Back of Card */
                    <div className="flex flex-col justify-between h-full relative z-10">
                      <div className="w-full h-10 bg-black/40 -mx-7 mt-2" />
                      <div className="flex justify-end items-center px-4">
                        <div className="bg-white text-slate-900 font-mono text-xs px-3 py-1 font-bold rounded">
                          CVV: 894
                        </div>
                      </div>
                      <div className="text-[9px] text-white/60 leading-tight">
                        Issued by SmartPay India Financial Services. For academic and simulated Indian digital wallet demonstration.
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons under Card */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowFullNumber(!showFullNumber)}
                  className="px-4 py-2 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 flex items-center gap-2 shadow-sm"
                >
                  {showFullNumber ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showFullNumber ? 'Hide Details' : 'Show Details'}
                </button>

                <button
                  type="button"
                  onClick={() => setIsFrozen(!isFrozen)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all ${
                    isFrozen
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  {isFrozen ? 'Unfreeze Card' : 'Freeze Card'}
                </button>
              </div>
            </div>

            {/* Right Column: Card Controls & Limits */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Card Controls & Security
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Configure your virtual RuPay card spend limits and permissions.
                  </p>
                </div>

                {/* Spending Limit Slider in Rupees */}
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Monthly Spending Limit (INR)
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">
                      {formatCurrency(monthlyLimit)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="100000"
                    step="5000"
                    value={monthlyLimit}
                    onChange={(e) => setMonthlyLimit(e.target.value)}
                    className="w-full accent-[#372AA4] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>₹5,000</span>
                    <span>₹50,000</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Online E-commerce / UPI</p>
                      <p className="text-[11px] text-slate-400">Allow domestic internet purchases</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded text-[#372AA4] focus:ring-0 cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Contactless (Tap & Pay)</p>
                      <p className="text-[11px] text-slate-400">NFC payments up to ₹5,000 without PIN</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded text-[#372AA4] focus:ring-0 cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">ATM Cash Withdrawal</p>
                      <p className="text-[11px] text-slate-400">Simulated micro-ATM counter limit</p>
                    </div>
                    <input type="checkbox" className="rounded text-[#372AA4] focus:ring-0 cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
