import React, { useState } from 'react';
import { Sparkles, ArrowUp, X, Bot, Check, MessageSquare } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

export const SmartAssistantPill = ({ balance = 0, totalReceived = 0, totalSent = 0 }) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Namaste ${user?.fullName ? user.fullName.split(' ')[0] : 'there'}! I am your SmartPay Financial Copilot. How can I assist your Rupee (₹) cashflow today?`,
    },
  ]);

  const promptSuggestions = [
    'What is my available balance?',
    'How much did I receive this month?',
    'What was my largest transfer?',
    'Check my account security status',
  ];

  const handleAsk = (textToAsk) => {
    const q = textToAsk || query;
    if (!q.trim()) return;

    const userMsg = { sender: 'user', text: q };
    let aiResponse = '';

    const lower = q.toLowerCase();
    if (lower.includes('balance') || lower.includes('available')) {
      aiResponse = `Your current SmartPay balance is ${formatCurrency(balance)}. All transactions are backed by ACID compliance and instant settlement.`;
    } else if (lower.includes('receive') || lower.includes('income')) {
      aiResponse = `You have received a total of ${formatCurrency(totalReceived)} across your incoming transfers and simulated UPI top-ups.`;
    } else if (lower.includes('transfer') || lower.includes('sent') || lower.includes('spend')) {
      aiResponse = `Your total outgoing transfer volume is ${formatCurrency(totalSent)}. Your spending trend this week is within optimal parameters.`;
    } else if (lower.includes('security') || lower.includes('safe')) {
      aiResponse = `Your account is protected with Spring Security, 12-round BCrypt encryption, and secure server-managed HTTP sessions. No unauthorized breaches detected.`;
    } else {
      aiResponse = `Based on your SmartPay records, your account is in excellent standing with a net balance of ${formatCurrency(balance)}. Would you like to make a quick transfer or fund your account?`;
    }

    setMessages((prev) => [...prev, userMsg, { sender: 'ai', text: aiResponse }]);
    setQuery('');
  };

  return (
    <>
      {/* Floating Pill matching Image 3 bottom bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4 pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/90 dark:bg-surface-darker/95 backdrop-blur-md text-white rounded-full p-2 pl-4 pr-2 shadow-2xl border border-slate-700/60 flex items-center justify-between gap-3 transition-transform hover:scale-[1.01]">
          <div className="flex items-center gap-2.5 flex-1 cursor-pointer" onClick={() => setIsOpen(true)}>
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              placeholder="Ask me anything about your finance..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setIsOpen(true);
                  handleAsk(query);
                }
              }}
              onFocus={() => setIsOpen(true)}
              className="bg-transparent border-none text-xs text-white placeholder-slate-400 focus:outline-none w-full"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              if (query.trim()) handleAsk(query);
            }}
            className="w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-colors shrink-0 shadow-md"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expanded AI Copilot Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    SmartPay AI Financial Copilot
                  </h3>
                  <p className="text-[11px] text-slate-400">Real-time ledger analytics & balance insights (INR)</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3.5 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#372AA4] text-white rounded-br-none'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggested Quick Questions */}
            <div className="py-2 flex flex-wrap gap-1.5">
              {promptSuggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleAsk(s)}
                  className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#ECEBFA] hover:text-[#372AA4] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about spending, balances, transfers..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAsk(query);
                }}
                className="flex-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#372AA4]/20"
              />
              <button
                type="button"
                onClick={() => handleAsk(query)}
                className="p-2.5 rounded-xl bg-[#372AA4] hover:bg-[#2E228F] text-white transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
