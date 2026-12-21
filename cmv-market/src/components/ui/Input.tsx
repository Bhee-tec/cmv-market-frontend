import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {label?: string;error?: string;}

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || props.name;
  return <div className="w-full">{label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-text-primary">{label}</label>}<input id={inputId} className={`h-11 w-full rounded-lg border bg-surface px-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue ${error ? 'border-error' : 'border-border-color'} ${className}`} {...props} />{error && <p className="mt-1 text-xs font-medium text-error">{error}</p>}</div>;
}