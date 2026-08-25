'use client';

import React from 'react';
import { useApp } from '@/lib/context';
import {
  LayoutDashboard,
  Activity,
  MessageSquare,
  Settings,
  LogOut,
  Brain,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { activeRole, logoutUser } = useApp();

  const menu = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'performance', label: 'Analytics', icon: Activity },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-65px)] shadow-sm">
      <div className="space-y-6">
        <div>
          <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-3">
            {activeRole} Portal
          </div>
          <nav className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (activeTab === 'analytics' && item.id === 'performance') || (activeTab === 'logs' && item.id === 'settings');
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-sans transition-all duration-200 ${
                    isActive
                      ? 'bg-purple-50 text-purple-700 border border-purple-200 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-normal'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-purple-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100 text-xs space-y-2">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold">
            <Brain className="w-4 h-4 text-purple-600" />
            <span>AI Rule Engine</span>
          </div>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            Real-time score &amp; attendance monitoring operational.
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-3">
        <button
          onClick={logoutUser}
          className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-semibold transition-all shadow-sm"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
        <div className="text-[10px] text-slate-400 text-center font-mono">
          PEP Portal v2.5
        </div>
      </div>
    </aside>
  );
}


