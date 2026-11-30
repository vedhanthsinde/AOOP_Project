import React, { useState } from 'react';
import { Eye, EyeOff, Copy, Check, CreditCard, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const WalletCard = ({ wallet, userName }) => {
  const [showBalance, setShowBalance] = useState(true);
  const [copied, setCopied] = useState(false);

  const balance = wallet ? wallet.balance : 0;
  const walletNumber = wallet ? wallet.walletNumber : 'PS-0000-0000';

  const handleCopy = () => {
    navigator.clipboard.writeText(walletNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#635BFF] via-[#7568F8] to-[#8B5CF6] p-7 text-white shadow-xl shadow-indigo-500/20">
      {/* Decorative ambient background rings */}
      <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-black/10 blur-xl pointer-events-none" />

      {/* Top Header */}
      <div className="relative flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-tight text-white/90 text-sm">PaySmart Wallet</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-medium border border-white/20">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
          <span>Active</span>
        </div>
      </div>

      {/* Balance Section */}
      <div className="relative my-6 z-10">
        <div className="flex items-center gap-2 text-white/80 text-xs font-medium">
          <span>Available Balance</span>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-1 hover:text-white transition-colors"
            title={showBalance ? "Hide Balance" : "Show Balance"}
            type="button"
          >
            {showBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
        <div className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1 font-mono">
          {showBalance ? formatCurrency(balance) : '₹ • • • • • •'}
        </div>
      </div>

      {/* Footer Details */}
      <div className="relative flex justify-between items-end pt-3 border-t border-white/15 z-10">
        <div>
          <span className="text-[10px] text-white/70 block uppercase tracking-wider">Account Holder</span>
          <span className="text-sm font-semibold tracking-wide capitalize">{userName || 'PaySmart Member'}</span>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-white/70 block uppercase tracking-wider">Wallet ID</span>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold tracking-wider">{walletNumber}</span>
            <button
              onClick={handleCopy}
              className="p-1 hover:bg-white/20 rounded-md transition-colors"
              title="Copy Wallet ID"
              type="button"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5 text-white/80" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
