import React from 'react';
import { motion } from 'framer-motion';
import { flashSaleProducts } from '../data/mockData';
import { ProductGrid } from '../components/product/ProductGrid';
export function Deals() {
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
        
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold font-heading mb-4">⚡ Hot Deals</h1>
          <p className="text-xl text-text-secondary">
            Limited time offers - save big today!
          </p>
        </div>
        <ProductGrid products={flashSaleProducts} />
      </motion.div>
    </div>);

}