import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, BadgeCheckIcon, RotateCcwIcon, TruckIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { categories } from '../../data/mockData';

export function Hero() {
  return (
    <section className="mb-5 grid gap-3 lg:grid-cols-[210px_minmax(0,1fr)_210px]">
      <nav className="hidden rounded-lg border border-border-subtle bg-surface p-2 shadow-sm lg:block" aria-label="Product categories">{categories.map((category) => <Link key={category.id} to={`/category/${category.slug}`} className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium hover:bg-bg-secondary hover:text-brand-blue">{category.name}<ArrowRightIcon className="h-3.5 w-3.5" /></Link>)}</nav>
      <div className="relative min-h-[290px] overflow-hidden rounded-lg bg-brand-blue sm:min-h-[340px]">
        <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400" alt="A selection of products available on CMV Market" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative flex min-h-[290px] max-w-xl flex-col justify-center p-7 text-white sm:min-h-[340px] sm:p-10"><span className="mb-3 w-fit rounded bg-white/15 px-2 py-1 text-xs font-bold">MEGA DEALS • THIS WEEK</span><h1 className="mb-3 text-3xl font-extrabold leading-tight sm:text-4xl">Big value across every category</h1><p className="mb-6 max-w-md text-sm leading-6 text-blue-50 sm:text-base">Shop trusted electronics, groceries, home essentials, fashion and more with nationwide delivery.</p><Link to="/deals" className="w-fit"><Button variant="inverted">Shop today’s deals<ArrowRightIcon className="ml-2 h-4 w-4" /></Button></Link></div>
      </div>
      <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
        <Link to="/support" className="flex min-h-24 items-center gap-3 rounded-lg border border-border-subtle bg-surface p-3 shadow-sm hover:border-brand-blue"><TruckIcon className="h-7 w-7 shrink-0 text-brand-blue" /><span><strong className="block text-sm">Fast delivery</strong><small className="text-text-muted">Across Nigeria</small></span></Link>
        <Link to="/faq" className="flex min-h-24 items-center gap-3 rounded-lg border border-border-subtle bg-surface p-3 shadow-sm hover:border-brand-blue"><RotateCcwIcon className="h-7 w-7 shrink-0 text-brand-blue" /><span><strong className="block text-sm">Easy returns</strong><small className="text-text-muted">Up to 30 days</small></span></Link>
        <Link to="/about" className="flex min-h-24 items-center gap-3 rounded-lg border border-border-subtle bg-surface p-3 shadow-sm hover:border-brand-blue"><BadgeCheckIcon className="h-7 w-7 shrink-0 text-brand-blue" /><span><strong className="block text-sm">Secure checkout</strong><small className="text-text-muted">Protected payment</small></span></Link>
      </div>
    </section>);

}