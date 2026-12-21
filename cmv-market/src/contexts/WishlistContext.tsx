import React, { useEffect, useState, createContext, useContext } from 'react';
import { Product } from '../data/mockData';
import { toast } from 'sonner';
interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
}
const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);
export function WishlistProvider({ children }: {children: React.ReactNode;}) {
  const [items, setItems] = useState<Product[]>(() => {
    const stored = localStorage.getItem('cmv-wishlist');
    return stored ? JSON.parse(stored) : [];
  });
  useEffect(() => {
    localStorage.setItem('cmv-wishlist', JSON.stringify(items));
  }, [items]);
  const addToWishlist = (product: Product) => {
    setItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        return prev;
      }
      toast.success('Added to wishlist');
      return [...prev, product];
    });
  };
  const removeFromWishlist = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
    toast.success('Removed from wishlist');
  };
  const isInWishlist = (productId: string) => {
    return items.some((item) => item.id === productId);
  };
  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist
      }}>
      
      {children}
    </WishlistContext.Provider>);

}
export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context)
  throw new Error('useWishlist must be used within WishlistProvider');
  return context;
}