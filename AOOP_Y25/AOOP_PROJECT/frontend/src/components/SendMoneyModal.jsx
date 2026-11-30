import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Plus, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { userService, transactionService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

export const SendMoneyModal = ({
  isOpen,
  onClose,
  initialData = {},
  onSuccess,
}) => {
  const { wallet, refreshWallet } = useAuth();
  const [amount, setAmount] = useState('500.00');
  const [recipientQuery, setRecipientQuery] = useState(initialData.identifier || 'bob@paysmart.com');
  const [recipient, setRecipient] = useState(initialData.recipient || {
    fullName: 'Bob Jones',
    email: 'bob@paysmart.com',
    walletNumber: 'PS-8921-3910'
  });
  const [note, setNote] = useState('');
  const [showRecipientSearch, setShowRecipientSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const quickAmounts = ['100.00', '500.00', '1000.00', '2000.00'];

  useEffect(() => {
    if (initialData.identifier) {
      setRecipientQuery(initialData.identifier);
      if (initialData.recipient) {
        setRecipient(initialData.recipient);
      }
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleLookup = async (query) => {
    setRecipientQuery(query);
    if (query.trim().length >= 3) {
      try {
        const res = await userService.lookupRecipient(query.trim());
        if (res && res.data && res.data.exists) {
          setRecipient(res.data);
          setError(null);
        }
      } catch (err) {
        // Keep current or show
      }
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setError(null);

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid transfer amount in Rupees (₹).');
      return;
    }

    if (!recipient || (!recipient.email && !recipient.walletNumber)) {
      setError('Please select or enter a valid recipient.');
      return;
    }

    setLoading(true);
    try {
      const targetIdentifier = recipient.email || recipient.walletNumber || recipientQuery;
      const res = await transactionService.transfer({
        recipientIdentifier: targetIdentifier,
        amount: numAmount,
        note: note || `Transfer to ${recipient.fullName || targetIdentifier}`,
      });

      // Confetti
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#372AA4', '#2ED573', '#FF6B6B'],
        });
      } catch (e) {}

      await refreshWallet();
      if (onSuccess) {
        onSuccess(res.data);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Transfer failed. Check sufficient balance.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
        {/* Red circular close button matching Image 4 */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 w-7 h-7 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors shadow-sm"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Modal Header matching Image 4 */}
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Sending Money
          </h2>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
            How much would you like to send?
          </h3>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSend} className="space-y-5">
          {/* Amount Input exclusively in INR (₹) */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus-within:ring-2 focus-within:ring-blue-500/20">
            <div className="flex items-center gap-1.5 flex-1">
              <span className="text-2xl font-extrabold text-slate-400">₹</span>
              <input
                type="number"
                step="0.01"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-2xl font-extrabold text-slate-900 dark:text-white bg-transparent border-none focus:outline-none w-full font-sans"
                placeholder="0.00"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl cursor-default">
              <span>₹ INR</span>
            </div>
          </div>

          {/* Quick Amount Chips in Indian Rupee */}
          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setAmount(q)}
                className={`py-2 px-1 rounded-2xl text-xs font-extrabold transition-all border ${
                  amount === q
                    ? 'border-2 border-blue-600 text-blue-600 bg-blue-50/50 dark:bg-blue-950/30 dark:border-blue-500 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                ₹{parseFloat(q).toFixed(0)}
              </button>
            ))}
          </div>

          {/* "From" Account Selector */}
          <div>
            <span className="text-xs font-semibold text-slate-400 block mb-1.5">From</span>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  ₹
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">SmartPay Savings Account</span>
                  <span className="text-[11px] text-slate-400 block">
                    card ending in {wallet?.walletNumber?.slice(-4) || '6678'} • Available {formatCurrency(wallet?.balance || 0)}
                  </span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>

          {/* "Receiving" Recipient Card */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-slate-400">Receiving</span>
              <button
                type="button"
                onClick={() => setShowRecipientSearch(!showRecipientSearch)}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                {showRecipientSearch ? 'Cancel' : 'Change Recipient'}
              </button>
            </div>

            {showRecipientSearch ? (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                <input
                  type="text"
                  placeholder="Type email (bob@paysmart.com) or wallet number..."
                  value={recipientQuery}
                  onChange={(e) => handleLookup(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRecipient({ fullName: 'Bob Jones', email: 'bob@paysmart.com', walletNumber: 'PS-9123-5678' });
                      setShowRecipientSearch(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-[11px] font-semibold"
                  >
                    Quick: Bob Jones
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRecipient({ fullName: 'Alice Smith', email: 'alice@paysmart.com', walletNumber: 'PS-9876-4321' });
                      setShowRecipientSearch(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-[11px] font-semibold"
                  >
                    Quick: Alice Smith
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-amber-100 flex items-center justify-center shrink-0">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(recipient?.fullName || 'Bob Jones')}&backgroundColor=ffdfbf`}
                    alt="Recipient Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                    {recipient?.fullName || 'Bob Jones'}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {recipient?.email ? `@${recipient.email.split('@')[0]}` : '@bob.jones'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Blue Send Action Button in Indian Rupee */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
          >
            {loading ? 'Processing Transfer...' : `Send ₹${parseFloat(amount || 0).toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
};
