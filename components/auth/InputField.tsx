'use client';

import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

interface InputFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: React.ElementType;
  error?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
  helperText?: string;
  disabled?: boolean;
  autoComplete?: string;
}

export function InputField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  required = false,
  showPasswordToggle = false,
  helperText,
  disabled = false,
  autoComplete,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const effectiveType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-1.5 text-left">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
        {helperText && <span className="text-[11px] text-slate-500 font-medium">{helperText}</span>}
      </div>

      <div className="relative rounded-xl shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Icon className="w-4 h-4 text-purple-600" />
          </div>
        )}

        <input
          id={id}
          type={effectiveType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`w-full py-2.5 text-xs text-slate-900 bg-slate-50 border rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 placeholder:text-slate-400 ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${showPasswordToggle ? 'pr-10' : 'pr-3.5'} ${
            error
              ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20 bg-rose-50/50'
              : 'border-slate-200 focus:border-purple-600 focus:ring-purple-600/20 hover:border-slate-300'
          }`}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>

      {error && (
        <div className="flex items-center space-x-1.5 text-rose-600 text-[11px] pt-0.5 animate-in fade-in slide-in-from-top-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

