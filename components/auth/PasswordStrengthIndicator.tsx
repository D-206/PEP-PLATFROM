'use client';

import React from 'react';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrengthIndicator({ password }: PasswordStrengthProps) {
  if (!password) return null;

  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { label: 'Weak', color: 'bg-rose-500', textColor: 'text-rose-600' },
    { label: 'Fair', color: 'bg-amber-500', textColor: 'text-amber-600' },
    { label: 'Good', color: 'bg-emerald-500', textColor: 'text-emerald-600' },
    { label: 'Strong', color: 'bg-purple-600', textColor: 'text-purple-700' },
  ];

  const currentLevel = levels[Math.max(0, score - 1)] || levels[0];

  return (
    <div className="space-y-1.5 pt-1 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-500 font-medium">Password Strength:</span>
        <span className={`font-semibold font-mono ${currentLevel.textColor}`}>{currentLevel.label}</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-full rounded-full transition-all duration-300 ${
              idx < score ? currentLevel.color : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

