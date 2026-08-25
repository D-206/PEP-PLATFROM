'use client';

import React from 'react';
import { RiskLevel } from '@/lib/types';
import { ShieldAlert, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

interface WeakSubjectBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function WeakSubjectBadge({ level, size = 'md', showLabel = true }: WeakSubjectBadgeProps) {
  const configs: Record<
    RiskLevel,
    { label: string; bg: string; text: string; border: string; icon: any }
  > = {
    CRITICAL: {
      label: 'Critical Risk (<40%)',
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      icon: ShieldAlert,
    },
    HIGH: {
      label: 'High Risk (<55%)',
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      border: 'border-orange-200',
      icon: AlertTriangle,
    },
    MEDIUM: {
      label: 'Needs Attention (55-70%)',
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: AlertCircle,
    },
    GOOD: {
      label: 'Good Standing (>70%)',
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: CheckCircle,
    },
  };

  const config = configs[level] || configs.GOOD;
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3.5 py-1.5 text-sm font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded-lg border font-semibold transition-all ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}
    >
      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

