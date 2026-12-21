import React, { useEffect, useState } from 'react';
import { ClockIcon } from 'lucide-react';
import { ProductCarousel } from '../product/ProductCarousel';
import { flashSaleProducts } from '../../data/mockData';

export function FlashSaleSection() {
  const [secondsLeft, setSecondsLeft] = useState(45_296);
  useEffect(() => {const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);return () => window.clearInterval(timer);}, []);
  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor(secondsLeft % 3600 / 60);
  const seconds = secondsLeft % 60;
  return <section className="mb-5"><div className="mb-2 flex items-center justify-between rounded-lg bg-error px-4 py-2 text-white"><div className="flex items-center gap-2"><ClockIcon className="h-5 w-5" /><strong>Flash Sales</strong></div><p className="text-xs font-semibold sm:text-sm">Ends in {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</p></div><ProductCarousel products={flashSaleProducts} title="Top deals right now" tone="deal" /></section>;
}