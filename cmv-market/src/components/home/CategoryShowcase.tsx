import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/mockData';

export function CategoryShowcase() {
  return <section className="mb-5 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">Shop by category</h2><Link to="/search" className="text-sm font-semibold text-brand-blue">View all</Link></div><div className="grid grid-cols-4 gap-3 sm:grid-cols-8">{categories.map((category) => <Link key={category.id} to={`/category/${category.slug}`} className="group text-center"><div className="mx-auto mb-2 aspect-square max-w-24 overflow-hidden rounded-lg bg-bg-secondary"><img src={category.image} alt="" className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-105" /></div><span className="block text-xs font-semibold leading-4 group-hover:text-brand-blue">{category.name}</span></Link>)}</div></section>;
}