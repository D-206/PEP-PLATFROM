'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context';
import { authenticateUser } from '@/lib/auth';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { InputField } from '@/components/auth/InputField';
import { Button } from '@/components/auth/Button';
import {
  Mail,
  Lock,
  ArrowRight,
  Shield,
  GraduationCap,
  Users,
  User,
  AlertCircle,
  Sparkles,
  UserPlus,
  KeyRound,
} from 'lucide-react';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithToken } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotNotice, setForgotNotice] = useState('');

  const roleParam = searchParams.get('role')?.toUpperCase();

  useEffect(() => {
    if (roleParam === 'TEACHER') {
      setEmail('teacher@pep.edu');
      setPassword('teacher123');
    } else if (roleParam === 'ADMIN') {
      setEmail('admin@pep.edu');
      setPassword('admin123');
    } else if (roleParam === 'PARENT') {
      setEmail('parent@pep.edu');
      setPassword('parent123');
    }
  }, [roleParam]);

  const isFormValid = email.trim().length > 0 && password.length > 0;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setError('');
    setForgotNotice('');
    setLoading(true);

    setTimeout(() => {
      const res = authenticateUser(email, password);
      setLoading(false);

      if (!res.success || !res.token || !res.user) {
        setError(res.error || 'Login failed. Please check your credentials.');
        return;
      }

      loginWithToken(res.token, res.user);

      const redirectPath = searchParams.get('redirect') || `/${res.user.role.toLowerCase()}/dashboard`;
      router.push(redirectPath);
    }, 450);
  };

  const handleQuickFill = (emailVal: string, passVal: string) => {
    setEmail(emailVal);
    setPassword(passVal);
    setError('');
    setForgotNotice('');
  };

  const handleForgotPassword = () => {
    setForgotNotice('For seed demo accounts, use password "admin123", "teacher123", "parent123", or "guest123". For custom accounts, contact support.');
  };

  const portalLabel = roleParam
    ? `${roleParam.charAt(0) + roleParam.slice(1).toLowerCase()} Login Portal`
    : 'Single Login Portal';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="text-left space-y-1.5">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-700 text-[11px] font-semibold mb-1">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>{portalLabel}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Welcome Back
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          {roleParam
            ? `Sign in to your ${roleParam.charAt(0) + roleParam.slice(1).toLowerCase()} account to access your portal.`
            : 'Login to your PEP account to access your role-based dashboard.'}
        </p>
      </div>

      {/* Main Elevated Form Card */}
      <div className="bg-white border border-slate-200 shadow-sm hover:shadow-md rounded-xl p-6 sm:p-7 space-y-5 transition-all">
        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2.5 animate-in fade-in slide-in-from-top-1 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Forgot Password Notice */}
        {forgotNotice && (
          <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 text-xs flex items-start space-x-2.5 animate-in fade-in slide-in-from-top-1 font-medium">
            <KeyRound className="w-4 h-4 flex-shrink-0 text-purple-600 mt-0.5" />
            <span>{forgotNotice}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <InputField
            id="login-email"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@pep.edu"
            icon={Mail}
            required
            autoComplete="email"
          />

          <InputField
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            icon={Lock}
            showPasswordToggle
            required
            autoComplete="current-password"
          />

          {/* Remember Me & Forgot Password Options */}
          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="flex items-center space-x-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-600/20 cursor-pointer"
              />
              <span className="text-slate-600 font-medium">Remember me</span>
            </label>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="font-semibold text-purple-600 hover:text-purple-800 hover:underline transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={!isFormValid || loading}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-sm transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Login to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Secondary Navigation to Register */}
        <div className="pt-3 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500 font-medium">
            Don't have an account?{' '}
            <Link
              href="/register"
              className="font-semibold text-purple-600 hover:text-purple-800 inline-flex items-center gap-1 hover:underline ml-1"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Sign Up</span>
            </Link>
          </p>
        </div>

        {/* Quick Seed Shortcuts */}
        <div className="pt-3 border-t border-slate-100 space-y-2">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 text-left font-semibold">
            Quick Seed Account Shortcuts:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('admin@pep.edu', 'admin123')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-[11px] text-slate-900 flex items-center space-x-2 transition-all text-left group"
            >
              <Shield className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="truncate">
                <div className="font-bold text-slate-900">Admin</div>
                <div className="text-[9px] text-slate-500 truncate font-mono">admin@pep.edu</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('teacher@pep.edu', 'teacher123')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-[11px] text-slate-900 flex items-center space-x-2 transition-all text-left group"
            >
              <GraduationCap className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="truncate">
                <div className="font-bold text-slate-900">Teacher</div>
                <div className="text-[9px] text-slate-500 truncate font-mono">teacher@pep.edu</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('parent@pep.edu', 'parent123')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-[11px] text-slate-900 flex items-center space-x-2 transition-all text-left group"
            >
              <Users className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="truncate">
                <div className="font-bold text-slate-900">Parent</div>
                <div className="text-[9px] text-slate-500 truncate font-mono">parent@pep.edu</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('guest@pep.edu', 'guest123')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-[11px] text-slate-900 flex items-center space-x-2 transition-all text-left group"
            >
              <User className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="truncate">
                <div className="font-bold text-slate-900">Guest</div>
                <div className="text-[9px] text-slate-500 truncate font-mono">guest@pep.edu</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthLayout>
      <Suspense fallback={<div className="text-xs text-slate-500 text-center font-medium">Loading Authentication Portal...</div>}>
        <LoginFormContent />
      </Suspense>
    </AuthLayout>
  );
}

