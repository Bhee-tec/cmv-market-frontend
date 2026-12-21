import React from 'react';

interface CardProps {children: React.ReactNode;className?: string;hover?: boolean;}

export function Card({ children, className = '', hover = false }: CardProps) {
  return <div className={`rounded-lg border border-border-subtle bg-surface shadow-sm ${hover ? 'transition-[box-shadow,border-color] duration-200 ease-out hover:border-border-color hover:shadow-md' : ''} ${className}`}>{children}</div>;
}