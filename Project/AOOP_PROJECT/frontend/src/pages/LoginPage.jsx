import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight, UserCheck } from 'lucide-react';
import { SmartPayLogo } from '../components/SmartPayLogo';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email.trim(), password, rememberMe);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
    setLoading(true);

    try {
      await login(demoEmail, demoPassword, true);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0EFFE] dark:bg-[#0B0F19] flex items-center justify-center p-4 sm:p-6 lg:p-8 selection:bg-indigo-100 selection:text-[#372AA4]">
      <div className="w-full max-w-4xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Left Column matching Image 2 */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#ECEBFA] to-[#E0E7FF] dark:from-slate-900 dark:to-brand-950 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800">
          <div>
            <SmartPayLogo size="md" className="mb-8" />

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
              Welcome back to your financial center
            </h2>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Access your real-time ledger, execute rapid transfers, and manage virtual cards with complete peace of mind.
            </p>
          </div>

          {/* Quick Demo Credentials for Viva / Testing */}
          <div className="my-6 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              Quick 1-Click Demo Accounts:
            </span>

            <button
              type="button"
              onClick={() => handleDemoLogin('alice@paysmart.com', 'Alice@123')}
              className="w-full text-left p-3 rounded-2xl bg-white/80 dark:bg-surface-cardDark hover:bg-white dark:hover:bg-slate-700 transition-all border border-slate-200/60 dark:border-slate-700 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">Alice Smith (Primary)</p>
                <p className="text-[10px] text-slate-500">alice@paysmart.com • ₹10,800</p>
              </div>
              <span className="text-[11px] font-bold text-[#372AA4] dark:text-indigo-400">Log In →</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('bob@paysmart.com', 'Bob@123')}
              className="w-full text-left p-3 rounded-2xl bg-white/80 dark:bg-surface-cardDark hover:bg-white dark:hover:bg-slate-700 transition-all border border-slate-200/60 dark:border-slate-700 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">Bob Jones (Recipient)</p>
                <p className="text-[10px] text-slate-500">bob@paysmart.com • ₹4,200</p>
              </div>
              <span className="text-[11px] font-bold text-[#372AA4] dark:text-indigo-400">Log In →</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>BCrypt password hashing & session token protected</span>
          </div>
        </div>

        {/* Right Column: Sign In Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Sign In
            </h3>
            <p className="text-xs text-slate-400 mt-1">Enter your credentials to access your SmartPay wallet.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#372AA4]/20 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#372AA4]/20 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400 text-[11px]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-slate-900 focus:ring-0"
                />
                <span>Remember me for 7 days</span>
              </label>
              <span className="text-[11px] font-semibold text-[#372AA4] dark:text-indigo-400 cursor-pointer hover:underline">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-black text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {loading ? 'Authenticating...' : 'Sign In to SmartPay'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-6">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-bold text-slate-900 dark:text-white underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
