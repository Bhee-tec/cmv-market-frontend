import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartIcon, HomeIcon, LayoutGridIcon, SearchIcon, ShoppingCartIcon } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';

export function MobileBottomNav() {
  const location = useLocation();
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navItems = [{ icon: HomeIcon, label: 'Home', path: '/' }, { icon: LayoutGridIcon, label: 'Categories', path: '/category/electronics' }, { icon: SearchIcon, label: 'Search', path: '/search' }, { icon: HeartIcon, label: 'Saved', path: '/wishlist', badge: wishlistItems.length }, { icon: ShoppingCartIcon, label: 'Cart', path: '/cart', badge: itemCount }];
  return <nav className="safe-area-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border-color bg-surface shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden" aria-label="Mobile navigation"><div className="mx-auto flex max-w-lg items-center justify-around px-1 py-1.5">{navItems.map(({ icon: Icon, label, path, badge }) => {const active = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);return <Link key={path} to={path} className={`flex min-w-14 flex-col items-center gap-0.5 rounded-md px-2 py-1.5 text-[11px] font-semibold transition-colors duration-150 ease-out ${active ? 'bg-blue-50 text-brand-blue dark:bg-blue-950/30' : 'text-text-muted'}`}><span className="relative"><Icon className="h-5 w-5" />{!!badge && <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[9px] font-bold text-white">{badge > 9 ? '9+' : badge}</span>}</span><span>{label}</span></Link>;})}</div></nav>;
}