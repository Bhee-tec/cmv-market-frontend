import React from 'react';
import { StarIcon } from 'lucide-react';
interface RatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}
export function Rating({
  rating,
  reviewCount,
  size = 'md',
  showCount = true
}: RatingProps) {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) =>
        <StarIcon
          key={star}
          className={`${sizes[size]} ${star <= Math.round(rating) ? 'fill-warning text-warning' : 'fill-none text-border-color'}`} />

        )}
      </div>
      {showCount && reviewCount &&
      <span className={`${textSizes[size]} text-text-muted ml-1`}>
          ({reviewCount.toLocaleString()})
        </span>
      }
    </div>);

}