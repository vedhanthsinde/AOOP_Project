import React, { useState } from 'react';
import { CreditCard, Hash, ArrowRight, UserCheck } from 'lucide-react';
import { userService } from '../services/api';

export const QuickTransferCard = ({ onOpenTransferModal }) => {
  const [transferMode, setTransferMode] = useState('card'); // 'card' or 'id'
  const [identifier, setIdentifier] = useState('');
  const [recipient, setRecipient] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);

  const handleIdentifierChange = async (e) => {
    const val = e.target.value;
    setIdentifier(val);
    setRecipient(null);

    if (val.length >= 4) {
      setLookupLoading(true);
      try {
        const res = await userService.lookupRecipient(val);
        if (res && res.data && res.data.exists) {
          setRecipient(res.data);
        }
      } catch (err) {
        // Not found or error
      } finally {
        setLookupLoading(false);
      }
    }
  };

  const handleMakeTransfer = () => {
    onOpenTransferModal({
      identifier: identifier.trim(),
      recipient,
      mode: transferMode,
    });
  };

  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm">
      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
        Quick Transfer
      </h3>

      {/* Pill tabs matching Image 1 */}
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setTransferMode('card')}
          className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all text-center ${
            transferMode === 'card'
              ? 'border-2 border-[#372AA4] text-[#372AA4] dark:border-indigo-400 dark:text-indigo-400 bg-white dark:bg-surface-dark'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white border-2 border-transparent'
          }`}
        >
          Via Card number
        </button>
        <button
          type="button"
          onClick={() => setTransferMode('id')}
          className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all text-center ${
            transferMode === 'id'
              ? 'border-2 border-[#372AA4] text-[#372AA4] dark:border-indigo-400 dark:text-indigo-400 bg-white dark:bg-surface-dark'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white border-2 border-transparent'
          }`}
        >
          Via id number
        </button>
      </div>

      {/* Input matching Image 1 */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder={transferMode === 'card' ? 'Enter Card Number (e.g. PS-1001-2002)' : 'Enter email or wallet ID'}
          value={identifier}
          onChange={handleIdentifierChange}
          className="w-full bg-[#F4F6FA] dark:bg-slate-800/80 border-none rounded-2xl px-4 py-3 text-xs font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#372AA4]/20"
        />

        {recipient && (
          <div className="mt-2 p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300 animate-fade-in">
            <span className="flex items-center gap-1.5 font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              {recipient.fullName}
            </span>
            <span className="text-[10px] opacity-75">{recipient.walletNumber}</span>
          </div>
        )}
      </div>

      {/* Make Transfer Button matching Image 1 */}
      <button
        type="button"
        onClick={handleMakeTransfer}
        className="w-full py-3.5 rounded-2xl bg-[#372AA4] hover:bg-[#2E228F] text-white text-xs font-bold shadow-md shadow-brand-purple/20 transition-all flex items-center justify-center gap-1.5 transform hover:-translate-y-0.5 active:translate-y-0"
      >
        Make Transfer
      </button>
    </div>
  );
};
