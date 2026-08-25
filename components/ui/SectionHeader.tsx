'use client';

import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ElementType;
}

export function SectionHeader({ title, subtitle, action, icon: Icon }: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
      <div className="flex items-center space-x-3">
        {Icon && (
          <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div>
          <h2 className="font-heading font-poppins text-xl font-semibold text-slate-900 flex items-center gap-2">{title}</h2>
          {subtitle && <p className="font-sans text-sm text-slate-500 font-normal mt-1">{subtitle}</p>}
        </div>
      </div>

      {action && <div className="flex items-center space-x-3">{action}</div>}
    </div>
  );
}
