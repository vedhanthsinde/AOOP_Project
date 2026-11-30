import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  CreditCard,
  Lock,
  Smartphone,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { SmartPayLogo } from '../components/SmartPayLogo';
import { formatCurrency } from '../utils/formatters';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#F4F6FA] dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-indigo-100 selection:text-[#372AA4]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#372AA4]/10 via-[#FF6B6B]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEBFA] dark:bg-brand-900/40 text-[#372AA4] dark:text-indigo-300 text-xs font-bold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-[#372AA4] animate-pulse" />
                Digital Wallet Solutions
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Your Money. <br />
                <span className="bg-gradient-to-r from-[#372AA4] via-indigo-600 to-[#FF6B6B] bg-clip-text text-transparent">
                  Your Control.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Experience instant, frictionless peer-to-peer transfers, real-time analytics,
                and bank-grade security. SmartPay redefines financial empowerment with a clean,
                modern architecture built on Spring Boot and React.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#372AA4] hover:bg-[#2E228F] text-white font-bold text-xs shadow-xl shadow-[#372AA4]/25 hover:shadow-[#372AA4]/40 transition-all transform hover:-translate-y-0.5"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Explore Demo Account
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> 100% Simulated Money
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Lock className="w-4 h-4 text-[#372AA4]" /> BCrypt & Session Protected
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Zap className="w-4 h-4 text-amber-500" /> Instant ACID Transfers
                </span>
              </div>
            </div>

            {/* Right: Interactive Wallet UI Mockup */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-sm sm:max-w-md bg-white/80 dark:bg-surface-dark/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-2xl relative">
                {/* Official Logo Banner */}
                <div className="flex justify-center mb-6">
                  <SmartPayLogo size="lg" />
                </div>

                {/* Digital Card Preview */}
                <div className="rounded-2xl bg-gradient-to-tr from-[#1E1B4B] via-[#372AA4] to-[#4F46E5] p-6 text-white shadow-lg relative overflow-hidden mb-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-semibold tracking-wider uppercase opacity-80">SmartPay RuPay Platinum</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/20 font-mono">₹ INR</span>
                  </div>
                  <div className="mb-6">
                    <span className="text-[11px] opacity-75">Available Wallet Balance</span>
                    <div className="text-3xl font-extrabold font-sans tracking-tight mt-0.5">₹ 24,450.00</div>
                  </div>
                  <div className="flex justify-between items-end text-xs pt-2 border-t border-white/20">
                    <div>
                      <span className="text-[10px] opacity-75 block">Cardholder</span>
                      <span className="font-semibold">Alice Smith</span>
                    </div>
                    <span className="font-mono font-bold tracking-wider">PS-8492-1920</span>
                  </div>
                </div>

                {/* Floating Activity Feed */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                        ↓
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">Top-Up Completed</p>
                        <p className="text-[10px] text-slate-400">Simulated NetBanking</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-emerald-600">+₹5,000.00</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-[#372AA4] flex items-center justify-center font-bold">
                        ↑
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">Transfer to Dylan</p>
                        <p className="text-[10px] text-slate-400">Online food order</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">-₹550.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-white dark:bg-surface-dark border-y border-slate-200/60 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold text-[#372AA4] dark:text-indigo-400 uppercase tracking-wider">
              Engineered for Excellence
            </h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              A Complete Digital Wallet Ecosystem
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Built with clean Object-Oriented principles, ACID transactions, and reactive UX.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant Transfers',
                desc: 'Send money to any user via registered email or unique wallet number with atomic consistency.',
              },
              {
                icon: RefreshCw,
                title: 'Zero-Fee Top-Up',
                desc: 'Simulate instant deposits from multiple payment channels directly into your wallet.',
              },
              {
                icon: TrendingUp,
                title: 'Rich Analytics',
                desc: 'Visualize monthly cashflow trends and volume ratios with responsive Recharts visualizers.',
              },
              {
                icon: ShieldCheck,
                title: 'Bank-Grade Security',
                desc: 'Guarded by Spring Security, BCrypt hashing, and strict wallet ownership verification.',
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#F4F6FA] dark:bg-surface-cardDark border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#ECEBFA] text-[#372AA4] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 bg-white dark:bg-surface-dark border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <SmartPayLogo size="sm" />
            <span>&copy; {new Date().getFullYear()} SmartPay Digital Wallet Solutions. College AOOP Project.</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span>Java 21</span>
            <span>•</span>
            <span>Spring Boot</span>
            <span>•</span>
            <span>React + Vite</span>
            <span>•</span>
            <span>MySQL</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
