import React from 'react';
import { Product } from '../../data/mockData';
import { ProductCard } from './ProductCard';

interface ProductGridProps {products: Product[];onQuickView?: (product: Product) => void;}

export function ProductGrid({ products, onQuickView }: ProductGridProps) {
  return <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">{products.map((product) => <ProductCard key={product.id} product={product} onQuickView={onQuickView} />)}</div>;
}