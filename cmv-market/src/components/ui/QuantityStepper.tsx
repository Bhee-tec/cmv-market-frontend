import React from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99
}: QuantityStepperProps) {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };
  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };
  return (
    <div className="flex items-center gap-3 border border-border-color rounded-xl p-1">
      <button
        onClick={handleDecrement}
        disabled={value <= min}
        className="p-2 hover:bg-surface-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease quantity">
        
        <MinusIcon className="w-4 h-4" />
      </button>
      <span className="min-w-[2rem] text-center font-medium">{value}</span>
      <button
        onClick={handleIncrement}
        disabled={value >= max}
        className="p-2 hover:bg-surface-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Increase quantity">
        
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>);

}