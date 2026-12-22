
import { useEffect, useState } from 'react';
import { ClockIcon } from 'lucide-react';

import { ProductCarousel } from '../product/ProductCarousel';
import { flashSaleProducts, type Product } from '../../data/mockData';
import { getProducts } from '../../services/product';
import { adaptMedusaProduct } from '../../services/productAdapter';

export function FlashSaleSection() {
  const [secondsLeft, setSecondsLeft] = useState(45_296);
  const [medusaProducts, setMedusaProducts] = useState<Product[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    getProducts()
      .then((response) => {
        setMedusaProducts(response.map(adaptMedusaProduct));
      })
      .catch((error) => {
        console.error('Medusa flash sale products error:', error);
      });
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const productsToDisplay = medusaProducts.length
    ? medusaProducts
    : flashSaleProducts;

  return (
    <section className="mb-5">
      <div className="mb-2 flex items-center justify-between rounded-lg bg-error px-4 py-2 text-white">
        <div className="flex items-center gap-2">
          <ClockIcon className="h-5 w-5" />
          <strong>Flash Sales</strong>
        </div>

        <p className="text-xs font-semibold sm:text-sm">
          Ends in {String(hours).padStart(2, '0')}:
          {String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')}
        </p>
      </div>

      <ProductCarousel
        products={productsToDisplay}
        title="Top deals right now"
        tone="deal"
      />
    </section>
  );
}
