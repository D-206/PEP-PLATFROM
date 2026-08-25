'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { Role } from '@/lib/types';
import {
  Bell,
  Shield,
  GraduationCap,
  Users,
  User,
  Sparkles,
  AlertTriangle,
  X,
  LogOut,
  Search,
} from 'lucide-react';

export function Navbar() {
  const router = useRouter();
  const { activeRole, setActiveRole, currentUser, notifications, markNotificationAsRead, logoutUser } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRoleSwitch = (targetRole: Role) => {
    setActiveRole(targetRole);
    router.push('/login');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roleConfigs: Record<Role, { label: string; icon: any; color: string; bg: string }> = {
    ADMIN: { label: 'Admin View', icon: Shield, color: 'text-purple-600', bg: 'bg-purple-100 border-purple-300' },
    TEACHER: { label: 'Teacher View', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-100 border-purple-300' },
    PARENT: { label: 'Parent View', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100 border-purple-300' },
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 lg:px-8 py-3 flex items-center justify-between shadow-sm">
      {/* Brand Title & Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center shadow-md shadow-purple-500/20 text-white">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-heading font-poppins font-semibold text-lg text-slate-900 leading-tight flex items-center gap-2">
            PEP SaaS Portal
            <span className="font-sans text-[11px] px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium border border-purple-200">
              {activeRole} Active
            </span>
          </h1>
          <p className="font-sans text-xs text-slate-500 hidden sm:block font-normal">
            Student Performance Analyzer &amp; Engagement Platform
          </p>
        </div>
      </div>

      {/* Center Search Input Bar */}
      <div className="hidden md:flex items-center relative max-w-sm w-full mx-4">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search portal..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
        />
      </div>

      {/* Right User & Notification Controls */}
      <div className="flex items-center space-x-3">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-all"
            title="Notifications"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4 text-slate-700" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-slate-200 p-4 rounded-xl z-50 shadow-xl animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-purple-600" />
                  <h3 className="font-semibold text-sm text-slate-900">Notifications</h3>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationAsRead(n.id)}
                    className={`p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                      n.read
                        ? 'bg-slate-50 border-slate-200 text-slate-500'
                        : 'bg-purple-50 border-purple-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                        {n.priority === 'HIGH' && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                        {n.title}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed mb-2">{n.message}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>From: {n.senderName}</span>
                      <span>{n.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Pill */}
        <div className="hidden sm:flex items-center space-x-3 pl-3 border-l border-slate-200">
          <img
            src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={currentUser.name}
            className="w-9 h-9 rounded-full object-cover border border-purple-200 shadow-sm"
          />
          <div className="text-left">
            <div className="text-xs font-semibold text-slate-900 leading-tight">
              {currentUser.name}
            </div>
            <div className="text-[10px] text-purple-600 font-semibold font-mono">
              {currentUser.role}
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logoutUser}
          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-all text-xs font-semibold flex items-center space-x-1"
          title="Sign Out"
          aria-label="Sign Out"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

