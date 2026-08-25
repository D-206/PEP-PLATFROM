'use client';

import React from 'react';
import { Role } from '@/lib/types';
import { Users, GraduationCap, Shield, Check } from 'lucide-react';

interface RoleOption {
  id: Role;
  label: string;
  desc: string;
  emoji: string;
  icon: React.ElementType;
}

export const AUTH_ROLES: RoleOption[] = [
  {
    id: 'PARENT',
    label: 'Parent',
    desc: 'Monitor student progress & AI insights',
    emoji: '👨‍👩‍👧',
    icon: Users,
  },
  {
    id: 'TEACHER',
    label: 'Teacher',
    desc: 'Manage marks, rosters & attendance',
    emoji: '👨‍🏫',
    icon: GraduationCap,
  },
  {
    id: 'ADMIN',
    label: 'Admin',
    desc: 'System & user management control',
    emoji: '🛠️',
    icon: Shield,
  },
];

interface RoleSelectorProps {
  selectedRole: Role;
  onSelectRole: (role: Role) => void;
}

export function RoleSelector({ selectedRole, onSelectRole }: RoleSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700 text-left">
        Select Account Role <span className="text-rose-500">*</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {AUTH_ROLES.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onSelectRole(role.id)}
              className={`relative p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between space-y-2 group hover:shadow-sm ${
                isSelected
                  ? 'border-purple-600 bg-purple-50/70 text-purple-900 ring-2 ring-purple-600/20 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
              }`}
            >
              {isSelected && (
                <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-sm">
                  <Check className="w-2.5 h-2.5" />
                </div>
              )}

              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-slate-900 flex items-center gap-1">
                  <span>{role.label}</span>
                </span>
              </div>

              <p className="text-[10px] text-slate-500 font-medium leading-normal">
                {role.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

