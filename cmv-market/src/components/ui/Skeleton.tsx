import React from 'react';
interface SkeletonProps {
  className?: string;
}
export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse rounded-lg bg-bg-secondary ${className}`} />);

}
export function ProductCardSkeleton() {
  return (
    <div className="bg-surface rounded-2xl border border-border-subtle p-4">
      <Skeleton className="w-full aspect-square mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-3" />
      <Skeleton className="h-10 w-full" />
    </div>);

}