'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white border border-slate-200 shadow-sm rounded-xl p-6 transition-all ${className}`}>
      {children}
    </div>
  );
}
