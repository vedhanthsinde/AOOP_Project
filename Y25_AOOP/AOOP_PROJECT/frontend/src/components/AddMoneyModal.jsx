import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Zap, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { transactionService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

export const AddMoneyModal = ({ isOpen, onClose, onSuccess }) => {
  const { refreshWallet } = useAuth();
  const [amount, setAmount] = useState('1000.00');
  const [method, setMethod] = useState('Simulated UPI FastPay');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const quickAmounts = ['500.00', '1000.00', '2000.00', '5000.00'];

  if (!isOpen) return null;

  const handleFund = async (e) => {
    e.preventDefault();
    setError(null);

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please specify a positive top-up amount in Rupees (₹).');
      return;
    }

    setLoading(true);
    try {
      const res = await transactionService.topUp({
        amount: numAmount,
        paymentMethod: method,
      });

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#372AA4', '#2ED573', '#818CF8'],
        });
      } catch (e) {}

      await refreshWallet();
      if (onSuccess) onSuccess(res.data);
      onClose();
    } catch (err) {
      setError(err.message || 'Top-up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <span className="text-[11px] font-bold text-[#372AA4] dark:text-indigo-400 uppercase tracking-widest block">
            Instant Wallet Top-Up
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
            Fund your SmartPay Account
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Simulated Indian Rupee (₹) deposit credited directly to your balance.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleFund} className="space-y-5">
          {/* Amount input in Rupee */}
          <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:ring-2 focus-within:ring-[#372AA4]/20">
            <span className="text-[11px] font-bold text-slate-400 block mb-1">Deposit Amount (₹ INR)</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-slate-400">₹</span>
              <input
                type="number"
                step="0.01"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-3xl font-extrabold text-slate-900 dark:text-white bg-transparent border-none focus:outline-none w-full font-sans"
              />
            </div>
          </div>

          {/* Quick Amount Chips in Rupees */}
          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setAmount(q)}
                className={`py-2 px-1 rounded-2xl text-xs font-extrabold transition-all border ${
                  amount === q
                    ? 'border-2 border-[#372AA4] text-[#372AA4] bg-[#ECEBFA] dark:bg-brand-900/40 dark:border-indigo-400 dark:text-indigo-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                +₹{parseFloat(q).toFixed(0)}
              </button>
            ))}
          </div>

          {/* Funding Channel */}
          <div>
            <span className="text-xs font-semibold text-slate-400 block mb-1.5">Funding Channel</span>
            <div className="space-y-2">
              {[
                { id: 'Simulated UPI FastPay', label: 'Simulated UPI FastPay (GPay / PhonePe)', sub: 'Zero fees • Instant settlement' },
                { id: 'Simulated NetBanking', label: 'Simulated NetBanking (SBI / HDFC / ICICI)', sub: 'Instant bank-to-wallet credit' },
                { id: 'RuPay Card Deposit', label: 'Simulated RuPay / Debit Card', sub: 'Instant card payment simulation' },
              ].map((m) => (
                <div
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`p-3 rounded-2xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                    method === m.id
                      ? 'border-[#372AA4] bg-[#ECEBFA]/50 dark:bg-brand-900/30'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-[#372AA4] dark:text-indigo-400 flex items-center justify-center font-bold">
                      ✓
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{m.label}</p>
                      <p className="text-[10px] text-slate-400">{m.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-[#372AA4] hover:bg-[#2E228F] text-white font-extrabold text-xs shadow-md shadow-brand-purple/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
          >
            {loading ? 'Crediting Wallet...' : `Confirm & Deposit ₹${parseFloat(amount || 0).toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
};
