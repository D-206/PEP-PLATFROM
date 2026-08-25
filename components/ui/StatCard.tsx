'use client';

import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ElementType;
}

export function StatCard({ title, value, change, changeType = 'neutral', icon: Icon }: StatCardProps) {
  const changeColor =
    changeType === 'positive'
      ? 'text-emerald-600'
      : changeType === 'negative'
      ? 'text-rose-600'
      : 'text-purple-600';

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 flex items-center justify-between transition-all hover:shadow-md">
      <div className="space-y-1.5">
        <span className="font-sans text-sm text-slate-500">{title}</span>
        <div className="font-heading font-poppins text-2xl font-semibold text-slate-900">{value}</div>
        {change && <div className={`font-sans text-xs font-medium ${changeColor}`}>{change}</div>}
      </div>

      {Icon && (
        <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
