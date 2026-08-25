'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Brain, MessageSquare, Zap, Lock } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex overflow-hidden font-sans relative selection:bg-purple-600 selection:text-white">
      {/* Soft background ambient lighting */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-200/50 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-300/40 rounded-full blur-[128px] pointer-events-none"></div>

      {/* Split Layout Container */}
      <div className="w-full flex min-h-screen">
        {/* Left Panel: SaaS Branding & Abstract Hero (Desktop) */}
        <div className="hidden lg:flex lg:w-1/2 bg-white p-12 flex-col justify-between relative border-r border-slate-200 overflow-hidden">
          {/* Decorative subtle ambient purple gradients */}
          <div className="absolute top-1/4 right-10 w-72 h-72 bg-purple-100/60 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-200/40 rounded-full blur-3xl pointer-events-none"></div>

          {/* Top Brand Header */}
          <div className="relative z-10 flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-purple-600 p-0.5 shadow-md flex items-center justify-center text-white">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                PEP Platform
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200 font-semibold">
                  v2.5 SaaS
                </span>
              </span>
            </div>
          </div>

          {/* Center Showcase Content */}
          <div className="relative z-10 space-y-8 max-w-lg">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-purple-600" />
                <span>AI-Powered Academic Intelligence</span>
              </div>
              <h1 className="text-3xl xl:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Empowering Students, Teachers &amp; Parents with Real-Time AI Insights.
              </h1>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Single source of truth for academic performance analysis, deterministic weak-subject rule alerts, and direct parent-teacher engagement.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 hover:border-purple-200 transition-all">
                <div className="w-8 h-8 rounded-xl bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center">
                  <Brain className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Rule-Based AI Engine</h4>
                <p className="text-[11px] text-slate-500 font-medium leading-tight">Automated score drop &amp; attendance alerts.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 hover:border-purple-200 transition-all">
                <div className="w-8 h-8 rounded-xl bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Parent-Teacher Inbox</h4>
                <p className="text-[11px] text-slate-500 font-medium leading-tight">Direct messaging &amp; broadcast alerts.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 hover:border-purple-200 transition-all">
                <div className="w-8 h-8 rounded-xl bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Role Guarded Access</h4>
                <p className="text-[11px] text-slate-500 font-medium leading-tight">Strict JWT token route verification.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 hover:border-purple-200 transition-all">
                <div className="w-8 h-8 rounded-xl bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Instant Analytics</h4>
                <p className="text-[11px] text-slate-500 font-medium leading-tight">Score trend charts &amp; attendance log.</p>
              </div>
            </div>
          </div>

          {/* Bottom Left Footer Note */}
          <div className="relative z-10 flex items-center space-x-2 text-[11px] text-slate-500 font-mono font-medium">
            <Lock className="w-3.5 h-3.5 text-purple-600" />
            <span>Secure authentication using JWT and role-based access control</span>
          </div>
        </div>

        {/* Right Panel: Centered Auth Form Container */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 overflow-y-auto bg-slate-50">
          {/* Mobile Header Branding */}
          <div className="lg:hidden flex items-center justify-center space-x-2.5 mb-6 pt-4">
            <div className="w-10 h-10 rounded-xl bg-purple-600 p-0.5 shadow-md flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">PEP Platform</span>
          </div>

          {/* Centered Form Component Wrapper */}
          <div className="w-full max-w-md mx-auto my-auto py-6">
            {children}
          </div>

          {/* Mobile & Right Footer Note */}
          <div className="mt-8 text-center border-t border-slate-200 pt-4">
            <p className="text-[11px] text-slate-500 font-mono font-medium flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-purple-600" />
              <span>Secure authentication using JWT and role-based access control</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

