'use client';

import React, { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context';
import { registerUser } from '@/lib/auth';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { InputField } from '@/components/auth/InputField';
import { Button } from '@/components/auth/Button';
import { PasswordStrengthIndicator } from '@/components/auth/PasswordStrengthIndicator';
import {
  User,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  LogIn,
  Sparkles,
} from 'lucide-react';

function RegisterFormContent() {
  const router = useRouter();
  const { registerUserAccount } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Validation rules
  const passwordsMatch = confirmPassword.length === 0 || password === confirmPassword;
  const isPasswordValid = password.length >= 6;
  const isFormValid =
    name.trim().length >= 2 &&
    email.trim().length >= 5 &&
    isPasswordValid &&
    password === confirmPassword;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setError('');
    setSuccessMsg('');

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter passwords.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Role-agnostic identity creation (default assigned post-auth)
      const res = registerUser(name, email, password, 'PARENT', phone);
      setLoading(false);

      if (!res.success || !res.token || !res.user) {
        setError(res.error || 'Registration failed. Please try again.');
        return;
      }

      setSuccessMsg('Identity verified & JWT token issued! Redirecting to dashboard...');
      registerUserAccount(res.user, res.token);

      setTimeout(() => {
        router.push('/parent/dashboard');
      }, 500);
    }, 450);
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="text-left space-y-1.5">
        <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[11px] font-mono mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Identity Verification</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Create Your Account
        </h2>
        <p className="text-xs text-slate-400">
          Role-agnostic registration. Sign up to verify identity and access the PEP platform.
        </p>
      </div>

      {/* Form Card */}
      <div className="glass-panel p-6 sm:p-7 shadow-2xl border-slate-800 space-y-5 bg-slate-900/80">
        {/* Alerts */}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2.5 animate-in fade-in slide-in-from-top-1">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2.5 animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Role-Agnostic Form Controls */}
        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              id="reg-name"
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              icon={User}
              required
              autoComplete="name"
            />

            <InputField
              id="reg-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@pep.edu"
              icon={Mail}
              required
              autoComplete="email"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <InputField
                id="reg-password"
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                icon={Lock}
                showPasswordToggle
                required
                autoComplete="new-password"
                error={password.length > 0 && password.length < 6 ? 'Password must be at least 6 characters' : undefined}
              />
              <PasswordStrengthIndicator password={password} />
            </div>

            <InputField
              id="reg-confirm-password"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              icon={Lock}
              showPasswordToggle
              required
              autoComplete="new-password"
              error={!passwordsMatch ? 'Passwords do not match' : undefined}
            />
          </div>

          <InputField
            id="reg-phone"
            label="Phone Number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            icon={Phone}
            helperText="(Optional)"
            autoComplete="tel"
          />

          {/* Create Account Action */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={!isFormValid || loading}
              loading={loading}
              loadingText="Registering..."
              icon={ArrowRight}
            >
              Verify Identity &amp; Generate JWT Token
            </Button>
          </div>
        </form>

        {/* Secondary Text Link to Login */}
        <div className="pt-3 border-t border-slate-800/80 text-center">
          <p className="text-xs text-slate-400">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 hover:underline ml-1"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <AuthLayout>
      <Suspense fallback={<div className="text-xs text-slate-400 text-center">Loading Registration Portal...</div>}>
        <RegisterFormContent />
      </Suspense>
    </AuthLayout>
  );
}
