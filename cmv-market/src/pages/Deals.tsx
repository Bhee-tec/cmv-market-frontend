
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import { flashSaleProducts, type Product } from '../data/mockData';
import { ProductGrid } from '../components/product/ProductGrid';
import { getProducts } from '../services/product';
import { adaptMedusaProduct } from '../services/productAdapter';

export function Deals() {
  const [medusaProducts, setMedusaProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((response) => {
        setMedusaProducts(response.map(adaptMedusaProduct));
      })
      .catch((error) => {
        console.error('Medusa deals products error:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const productsToDisplay = medusaProducts.length
    ? medusaProducts
    : flashSaleProducts;

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-5xl font-bold">
            ⚡ Hot Deals
          </h1>

          <p className="text-xl text-text-secondary">
            Limited time offers - save big today!
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center text-text-muted">
            Loading products...
          </div>
        ) : (
          <ProductGrid products={productsToDisplay} />
        )}
      </motion.div>
    </div>
  );
}
