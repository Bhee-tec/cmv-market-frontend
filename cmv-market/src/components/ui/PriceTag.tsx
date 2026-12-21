import React from 'react';
import { formatNaira } from '../../utils/currency';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceTag({ price, originalPrice, discount, size = 'md' }: PriceTagProps) {
  const sizes = {
    sm: { price: 'text-base', original: 'text-xs', discount: 'text-[11px]' },
    md: { price: 'text-xl', original: 'text-sm', discount: 'text-xs' },
    lg: { price: 'text-3xl', original: 'text-base', discount: 'text-sm' }
  };

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={`${sizes[size].price} font-extrabold tracking-tight text-text-primary`}>{formatNaira(price)}</span>
      {originalPrice && originalPrice > price &&
      <>
          <span className={`${sizes[size].original} text-text-muted line-through`}>{formatNaira(originalPrice)}</span>
          {discount && <span className={`${sizes[size].discount} rounded bg-rose-50 px-1.5 py-0.5 font-bold text-error dark:bg-rose-950/40`}>-{discount}%</span>}
        </>
      }
    </div>);

}