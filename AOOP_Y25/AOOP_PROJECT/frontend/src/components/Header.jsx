import React, { useState } from 'react';
import { Menu, Sun, Moon, Bell, Mail, Search, ChevronDown, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export const Header = ({ onOpenSidebar, title = 'Overview' }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  const firstName = user?.fullName ? user.fullName.split(' ')[0] : 'Collins';

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#F4F6FA]/90 dark:bg-appBg-dark/90 backdrop-blur-md transition-colors">
      <div className="h-full px-4 sm:px-8 flex items-center justify-between">
        {/* Left: Title & Greeting matching Image 1 */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            type="button"
            className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {title}
            </h1>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Hi {firstName}, Welcome back
            </p>
          </div>
        </div>

        {/* Right: Currency Badge, Theme Switcher, Notifications, Mail, Avatar */}
        <div className="flex items-center gap-3">
          {/* Indian Currency Badge (Fixed to Indian Version) */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>₹ INR</span>
            <span className="text-[10px] text-slate-400 font-normal">(India)</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            type="button"
            className="w-10 h-10 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm transition-all"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notification Bell matching Image 1 */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              type="button"
              className="w-10 h-10 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm transition-all"
            >
              <Bell className="w-4 h-4" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-3 z-50 text-xs animate-fade-in">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800 font-bold text-slate-900 dark:text-white">
                  <span>Notifications</span>
                  <span className="text-[10px] text-[#372AA4] dark:text-[#818CF8]">All caught up</span>
                </div>
                <div className="p-3 mt-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">SmartPay Protected</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Encrypted sessions & atomic INR transfers active.</p>
                </div>
              </div>
            )}
          </div>

          {/* Mail Icon matching Image 1 */}
          <button
            type="button"
            className="w-10 h-10 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm transition-all"
          >
            <Mail className="w-4 h-4" />
          </button>

          {/* User Profile Avatar matching Image 1 */}
          <div className="relative flex items-center gap-2 pl-1">
            <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm relative">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user?.fullName || 'Collins')}&backgroundColor=ffdfbf`}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-surface-dark" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
