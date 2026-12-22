
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Product } from '../data/mockData';
import { toast } from 'sonner';
import { sdk } from '../lib/medusa';

interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  medusaLineItemId?: string;
}

interface CartContextType {
  items: CartItem[];
  cartId: string | null;
  addToCart: (
    product: Product,
    quantity?: number,
    color?: string,
    size?: string
  ) => Promise<void>;
  removeFromCart: (
    productId: string,
    variantId?: string,
    color?: string,
    size?: string
  ) => Promise<void>;
  updateQuantity: (
    productId: string,
    quantity: number,
    variantId?: string,
    color?: string,
    size?: string
  ) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_ID_KEY = 'cmv-medusa-cart-id';
const CART_PRODUCTS_KEY = 'cmv-cart-products';

type StoredProduct = {
  variantId: string;
  product: Product;
  color?: string;
  size?: string;
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState<string | null>(
    () => localStorage.getItem(CART_ID_KEY)
  );

  const getStoredProducts = (): StoredProduct[] => {
    try {
      return JSON.parse(
        localStorage.getItem(CART_PRODUCTS_KEY) || '[]'
      );
    } catch {
      return [];
    }
  };

  const saveStoredProducts = (products: StoredProduct[]) => {
    localStorage.setItem(
      CART_PRODUCTS_KEY,
      JSON.stringify(products)
    );
  };

  const getRegion = async () => {
    const { regions } = await sdk.store.region.list();

    const eurRegion = regions.find(
      (region) => region.currency_code.toLowerCase() === 'eur'
    );

    if (!eurRegion) {
      throw new Error('No EUR region is configured in Medusa.');
    }

    return eurRegion;
  };

  const createCart = async () => {
    const region = await getRegion();

    const { cart } = await sdk.store.cart.create({
      region_id: region.id,
    });

    localStorage.setItem(CART_ID_KEY, cart.id);
    setCartId(cart.id);

    return cart;
  };

  const getCart = async () => {
    const savedCartId = localStorage.getItem(CART_ID_KEY);

    if (!savedCartId) {
      setCartId(null);
      return null;
    }

    try {
      const { cart } = await sdk.store.cart.retrieve(savedCartId);
      setCartId(cart.id);
      return cart;
    } catch {
      localStorage.removeItem(CART_ID_KEY);
      setCartId(null);
      return null;
    }
  };

  const mapCartItems = (medusaItems: any[]): CartItem[] => {
    const storedProducts = getStoredProducts();

    return medusaItems.flatMap((lineItem) => {
      const stored = storedProducts.find(
        (entry) => entry.variantId === lineItem.variant_id
      );

      if (!stored) {
        console.error(
          `Missing local product information for ${lineItem.variant_id}`
        );
        return [];
      }

      return [{
        ...stored.product,
        id: lineItem.product_id || stored.product.id,
        selectedVariantId: lineItem.variant_id,
        quantity: lineItem.quantity,
        selectedColor: stored.color,
        selectedSize: stored.size,
        medusaLineItemId: lineItem.id,
        price: Number(lineItem.unit_price ?? stored.product.price),
        currency: 'EUR',
      }];
    });
  };

  useEffect(() => {
    let mounted = true;

    const initializeCart = async () => {
      try {
        const cart = await getCart();

        if (mounted && cart) {
          setCartId(cart.id);
          setItems(mapCartItems(cart.items || []));
        }
      } catch (error) {
        console.error('Cart initialization failed:', error);
        toast.error('Could not load your cart.');
      }
    };

    initializeCart();

    return () => {
      mounted = false;
    };
  }, []);

  const addToCart = async (
    product: Product,
    quantity = 1,
    color?: string,
    size?: string
  ) => {
    const variantId = product.selectedVariantId;

    if (!variantId) {
      toast.error('This product does not have a valid Medusa variant.');
      return;
    }

    try {
      let currentCart = await getCart();

      if (!currentCart) {
        currentCart = await createCart();
      }

      const storedProducts = getStoredProducts();

      const existingProduct = storedProducts.find(
        (entry) => entry.variantId === variantId
      );

      if (!existingProduct) {
        storedProducts.push({
          variantId,
          product,
          color,
          size,
        });
      }

      saveStoredProducts(storedProducts);

      const existingLineItem = currentCart.items?.find(
        (item: any) => item.variant_id === variantId
      );

      if (existingLineItem) {
        const { cart } = await sdk.store.cart.updateLineItem(
          currentCart.id,
          existingLineItem.id,
          {
            quantity: existingLineItem.quantity + quantity,
          }
        );

        setItems(mapCartItems(cart.items || []));
      } else {
        const { cart } = await sdk.store.cart.createLineItem(
          currentCart.id,
          {
            variant_id: variantId,
            quantity,
          }
        );

        setItems(mapCartItems(cart.items || []));
      }

      toast.success('Added to cart');
    } catch (error) {
      console.error('Add to cart failed:', error);
      toast.error(
        error instanceof Error
          ? error.message
          : 'Could not add product to cart.'
      );
    }
  };

  const removeFromCart = async (
    productId: string,
    variantId?: string,
    color?: string,
    size?: string
  ) => {
    try {
      const cart = await getCart();

      if (!cart) return;

      const lineItem = cart.items?.find((item: any) => {
        const stored = getStoredProducts().find(
          (entry) => entry.variantId === item.variant_id
        );

        return (
          item.product_id === productId &&
          (!variantId || item.variant_id === variantId) &&
          stored?.color === color &&
          stored?.size === size
        );
      });

      if (!lineItem) return;

      await sdk.store.cart.deleteLineItem(cart.id, lineItem.id);

      const updatedCart = await sdk.store.cart.retrieve(cart.id);

      const storedProducts = getStoredProducts().filter(
        (entry) => entry.variantId !== lineItem.variant_id
      );

      saveStoredProducts(storedProducts);
      setItems(mapCartItems(updatedCart.cart.items || []));

      toast.success('Removed from cart');
    } catch (error) {
      console.error('Remove cart item failed:', error);
      toast.error('Could not remove item.');
    }
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
    variantId?: string,
    color?: string,
    size?: string
  ) => {
    if (quantity <= 0) {
      await removeFromCart(productId, variantId, color, size);
      return;
    }

    try {
      const cart = await getCart();

      if (!cart) return;

      const lineItem = cart.items?.find((item: any) => {
        const stored = getStoredProducts().find(
          (entry) => entry.variantId === item.variant_id
        );

        return (
          item.product_id === productId &&
          (!variantId || item.variant_id === variantId) &&
          stored?.color === color &&
          stored?.size === size
        );
      });

      if (!lineItem) return;

      const { cart: updatedCart } =
        await sdk.store.cart.updateLineItem(
          cart.id,
          lineItem.id,
          { quantity }
        );

      setItems(mapCartItems(updatedCart.items || []));
    } catch (error) {
      console.error('Update cart quantity failed:', error);
      toast.error('Could not update quantity.');
    }
  };

  const clearCart = async () => {
    try {
      const cart = await getCart();

      if (cart) {
        for (const item of cart.items || []) {
          await sdk.store.cart.deleteLineItem(cart.id, item.id);
        }
      }

      setItems([]);
      saveStoredProducts([]);
      toast.success('Cart cleared');
    } catch (error) {
      console.error('Clear cart failed:', error);
      toast.error('Could not clear cart.');
    }
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        cartId,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}
