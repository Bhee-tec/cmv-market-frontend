import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
export function Wishlist() {
  const { items } = useWishlist();
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <HeartIcon className="w-24 h-24 text-text-muted mx-auto mb-6" />
        <h1 className="text-3xl font-bold font-heading mb-4">
          Your wishlist is empty
        </h1>
        <p className="text-text-muted mb-8">
          Save your favorite items for later!
        </p>
        <Link to="/">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>);

  }
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}>
        
        <h1 className="text-4xl font-bold font-heading mb-2">My Wishlist</h1>
        <p className="text-text-muted mb-8">
          {items.length} {items.length === 1 ? 'item' : 'items'} saved
        </p>
        <ProductGrid products={items} />
      </motion.div>
    </div>);

}