import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDownIcon,
  HeadphonesIcon,
  HeartIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  ShoppingCartIcon,
  SunIcon,
  UserIcon,
  XIcon,
} from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useTheme } from '../../contexts/ThemeContext';
import { categories, products } from '../../data/mockData';
import { sdk } from '../../lib/medusa';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    const checkCustomer = async () => {
      try {
        await sdk.store.customer.retrieve();

        if (mounted) {
          setIsAuthenticated(true);
        }
      } catch {
        if (mounted) {
          setIsAuthenticated(false);
        }
      }
    };

    checkCustomer();

    return () => {
      mounted = false;
    };
  }, []);

  const suggestions = searchQuery.trim()
    ? products
        .filter((product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();

    if (!searchQuery.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setShowSuggestions(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-color bg-surface shadow-sm">
      <div className="bg-brand-blue text-white">
        <div className="container mx-auto flex h-8 items-center justify-between px-4 text-[11px] sm:text-xs">
          <p className="truncate font-medium">
            Free delivery from ₦50,000 • Shop nationwide
          </p>

          <div className="hidden items-center gap-4 sm:flex">
            <Link to="/support" className="hover:underline">
              Help Centre
            </Link>
            <Link to="/account" className="hover:underline">
              Track Order
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center gap-3 lg:gap-6">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="rounded-lg p-2 hover:bg-bg-secondary lg:hidden"
            aria-label="Open menu"
          >
            <MenuIcon className="h-6 w-6" />
          </button>

          <Link
            to="/"
            className="flex shrink-0 items-center gap-2"
            aria-label="CMV Market home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue text-lg font-extrabold text-white">
              C
            </span>
            <span className="hidden text-lg font-extrabold tracking-tight sm:block">
              CMV Market
            </span>
          </Link>

          <form
            onSubmit={handleSearch}
            className="relative hidden min-w-0 flex-1 md:block"
          >
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search phones, appliances, fashion and more"
              className="h-11 w-full rounded-lg border border-border-color bg-bg-primary pl-10 pr-24 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
            />

            <button className="absolute right-1 top-1 h-9 rounded-md bg-brand-blue px-5 text-sm font-bold text-white hover:bg-brand-blue-hover">
              Search
            </button>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-12 overflow-hidden rounded-lg border border-border-color bg-surface shadow-xl">
                {suggestions.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={() => setShowSuggestions(false)}
                    className="flex items-center gap-3 border-b border-border-subtle p-3 last:border-0 hover:bg-bg-secondary"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-9 w-9 rounded object-cover"
                    />
                    <span className="truncate text-sm font-medium">
                      {product.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </form>

          <nav className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="hidden items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold hover:bg-bg-secondary lg:flex"
            >
              <UserIcon className="h-5 w-5" />
              <span>{isAuthenticated ? 'My Account' : 'Account'}</span>
              <ChevronDownIcon className="h-3 w-3" />
            </Link>

            <Link
              to="/support"
              className="hidden items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold hover:bg-bg-secondary xl:flex"
            >
              <HeadphonesIcon className="h-5 w-5" />
              <span>Help</span>
            </Link>

            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 hover:bg-bg-secondary"
              aria-label="Toggle colour theme"
            >
              {theme === 'light' ? (
                <MoonIcon className="h-5 w-5" />
              ) : (
                <SunIcon className="h-5 w-5" />
              )}
            </button>

            <Link
              to="/wishlist"
              className="relative rounded-lg p-2 hover:bg-bg-secondary"
              aria-label="Wishlist"
            >
              <HeartIcon className="h-5 w-5" />

              {wishlistItems.length > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-bold text-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 rounded-lg p-2 hover:bg-bg-secondary"
              aria-label="Cart"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              <span className="hidden text-sm font-semibold xl:block">
                Cart
              </span>

              {itemCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </nav>
        </div>

        <form
          onSubmit={handleSearch}
          className="relative pb-3 md:hidden"
        >
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-text-muted" />

          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search products"
            className="h-11 w-full rounded-lg border border-border-color bg-bg-primary pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none"
          />
        </form>

        <nav className="flex gap-5 overflow-x-auto border-t border-border-subtle py-2.5 text-sm font-semibold [scrollbar-width:none]">
          <Link to="/deals" className="shrink-0 text-error">
            Today’s Deals
          </Link>

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="shrink-0 hover:text-brand-blue"
            >
              {category.name}
            </Link>
          ))}

          <Link to="/brands" className="shrink-0 hover:text-brand-blue">
            Brands
          </Link>
        </nav>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <button
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                duration: 0.22,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-surface p-5 shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-lg font-extrabold">
                  CMV Market
                </span>

                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg p-2 hover:bg-bg-secondary"
                  aria-label="Close menu"
                >
                  <XIcon className="h-5 w-5" />
                </button>
              </div>

              <Link
                to={isAuthenticated ? '/account' : '/login'}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mb-5 flex items-center gap-3 rounded-lg bg-brand-blue p-4 font-bold text-white"
              >
                <UserIcon className="h-5 w-5" />
                {isAuthenticated
                  ? 'My Account'
                  : 'Sign in or create account'}
              </Link>

              <p className="mb-2 text-xs font-bold text-text-muted">
                SHOP CATEGORIES
              </p>

              <nav>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/category/${category.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block border-b border-border-subtle py-3 text-sm font-medium"
                  >
                    {category.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
