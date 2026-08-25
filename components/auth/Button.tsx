'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  icon?: React.ElementType;
  className?: string;
}

export function Button({
  children,
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  loadingText = 'Processing...',
  variant = 'primary',
  fullWidth = true,
  icon: Icon,
  className = '',
}: ButtonProps) {
  const baseStyles = 'py-3 px-5 rounded-xl font-semibold text-xs transition-all duration-200 flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500/40 active:scale-[0.99] select-none';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-500/30',
    secondary:
      'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 shadow-md',
    outline:
      'bg-transparent hover:bg-slate-800/50 text-indigo-400 border border-indigo-500/30 hover:border-indigo-500/60',
  };

  const disabledStyles = 'opacity-60 cursor-not-allowed active:scale-100 hover:brightness-100 shadow-none';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${
        disabled || loading ? disabledStyles : ''
      } ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-white flex-shrink-0" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
        </>
      )}
    </button>
  );
}
