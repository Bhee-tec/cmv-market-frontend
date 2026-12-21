import React, { useEffect, useState, createContext, useContext } from 'react';
import { Product } from '../data/mockData';
import { toast } from 'sonner';
interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}
interface CartContextType {
  items: CartItem[];
  addToCart: (
  product: Product,
  quantity?: number,
  color?: string,
  size?: string)
  => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export function CartProvider({ children }: {children: React.ReactNode;}) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('cmv-cart');
    return stored ? JSON.parse(stored) : [];
  });
  useEffect(() => {
    localStorage.setItem('cmv-cart', JSON.stringify(items));
  }, [items]);
  const addToCart = (
  product: Product,
  quantity = 1,
  color?: string,
  size?: string) =>
  {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
        item.id === product.id &&
        item.selectedColor === color &&
        item.selectedSize === size
      );
      if (existing) {
        toast.success('Updated cart quantity');
        return prev.map((item) =>
        item.id === product.id &&
        item.selectedColor === color &&
        item.selectedSize === size ?
        {
          ...item,
          quantity: item.quantity + quantity
        } :
        item
        );
      }
      toast.success('Added to cart');
      return [
      ...prev,
      {
        ...product,
        quantity,
        selectedColor: color,
        selectedSize: size
      }];

    });
  };
  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
    toast.success('Removed from cart');
  };
  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
    prev.map((item) =>
    item.id === productId ?
    {
      ...item,
      quantity
    } :
    item
    )
    );
  };
  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared');
  };
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount
      }}>
      
      {children}
    </CartContext.Provider>);

}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}