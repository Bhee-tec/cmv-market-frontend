import React from 'react';
import { motion } from 'framer-motion';
import { brands } from '../data/mockData';
export function Brands() {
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
        
        <h1 className="text-4xl font-bold font-heading mb-8">Our Brands</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand) =>
          <motion.div
            key={brand.id}
            whileHover={{
              y: -4
            }}
            className="bg-surface rounded-2xl border border-border-subtle p-8 flex items-center justify-center hover:shadow-card-hover transition-shadow cursor-pointer">
            
              <img
              src={brand.logo}
              alt={brand.name}
              className="w-full h-24 object-contain grayscale hover:grayscale-0 transition-all" />
            
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>);

}