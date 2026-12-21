import React, { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../../data/mockData';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {products: Product[];title: string;onQuickView?: (product: Product) => void;tone?: 'default' | 'deal';}

export function ProductCarousel({ products, title, onQuickView, tone = 'default' }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => scrollRef.current?.scrollBy({ left: direction === 'left' ? -620 : 620, behavior: 'smooth' });
  return <section className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-sm"><div className={`flex h-12 items-center justify-between px-4 ${tone === 'deal' ? 'bg-brand-blue text-white' : 'border-b border-border-subtle'}`}><h2 className="text-base font-bold sm:text-lg">{title}</h2><div className="flex items-center gap-1"><Link to="/deals" className={`mr-2 text-xs font-bold ${tone === 'deal' ? 'text-white' : 'text-brand-blue'}`}>SEE ALL</Link><button onClick={() => scroll('left')} className="rounded p-1.5 hover:bg-black/10" aria-label="Previous products"><ChevronLeftIcon className="h-4 w-4" /></button><button onClick={() => scroll('right')} className="rounded p-1.5 hover:bg-black/10" aria-label="Next products"><ChevronRightIcon className="h-4 w-4" /></button></div></div><div ref={scrollRef} className="grid auto-cols-[minmax(158px,1fr)] grid-flow-col gap-2 overflow-x-auto p-3 sm:auto-cols-[210px] sm:gap-3 [scrollbar-width:none]">{products.map((product) => <ProductCard key={product.id} product={product} onQuickView={onQuickView} />)}</div></section>;
}