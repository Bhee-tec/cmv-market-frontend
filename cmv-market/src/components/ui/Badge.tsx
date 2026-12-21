import React from 'react';

interface BadgeProps {type: 'NEW' | 'HOT' | 'SALE' | 'LOW_STOCK';children?: React.ReactNode;}

export function Badge({ type, children }: BadgeProps) {
  const styles = { NEW: 'bg-brand-blue text-white', HOT: 'bg-error text-white', SALE: 'bg-rose-50 text-error dark:bg-rose-950/50', LOW_STOCK: 'bg-amber-100 text-amber-900' };
  const labels = { NEW: 'NEW', HOT: 'HOT', SALE: 'DEAL', LOW_STOCK: 'LOW STOCK' };
  return <span className={`rounded px-1.5 py-1 text-[10px] font-extrabold ${styles[type]}`}>{children || labels[type]}</span>;
}