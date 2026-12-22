
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontalIcon, XIcon } from 'lucide-react';

import { products, categories } from '../data/mockData';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { formatNaira } from '../utils/currency';
import { getProducts } from '../services/product';
import { adaptMedusaProduct } from '../services/productAdapter';
import type { Product } from '../data/mockData';

export function Category() {
  const { slug } = useParams();

  const category = categories.find((item) => item.slug === slug);

  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3_500_000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [medusaProducts, setMedusaProducts] = useState<Product[] | null>(null);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    getProducts()
      .then((response) => {
        setMedusaProducts(response.map(adaptMedusaProduct));
      })
      .catch((error) => {
        console.error('Medusa category products error:', error);
        setMedusaProducts(null);
      })
      .finally(() => {
        setLoadingProducts(false);
      });
  }, []);

  const allProducts = medusaProducts ?? products;

  const categoryProducts = allProducts.filter(
    (product) => product.category.toLowerCase() === slug?.toLowerCase()
  );

  const brands = Array.from(
    new Set(categoryProducts.map((product) => product.brand))
  );

  const resetFilters = () => {
    setSelectedBrands([]);
    setPriceRange([0, 3_500_000]);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand]
    );
  };

  let filteredProducts = categoryProducts.filter(
    (product) =>
      (!selectedBrands.length || selectedBrands.includes(product.brand)) &&
      product.price >= priceRange[0] &&
      product.price <= priceRange[1]
  );

  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }

  if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.rating - a.rating
    );
  }

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Category not found</h1>
      </div>
    );
  }

  const FilterPanel = () => (
    <div className="bg-surface p-4">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-bold">Filter products</h2>

        <button
          onClick={() => setShowFilters(false)}
          className="rounded p-1 hover:bg-bg-secondary lg:hidden"
          aria-label="Close filters"
        >
          <XIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-6">
        <h3 className="mb-3 text-sm font-bold">Price range</h3>

        <div className="space-y-2">
          <Input
            type="number"
            value={priceRange[0]}
            onChange={(event) =>
              setPriceRange([Number(event.target.value), priceRange[1]])
            }
            placeholder="Minimum price"
          />

          <Input
            type="number"
            value={priceRange[1]}
            onChange={(event) =>
              setPriceRange([priceRange[0], Number(event.target.value)])
            }
            placeholder="Maximum price"
          />
        </div>

        <p className="mt-2 text-xs text-text-muted">
          {formatNaira(priceRange[0])} – {formatNaira(priceRange[1])}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="mb-3 text-sm font-bold">Brand</h3>

        <div className="space-y-3">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-border-color text-brand-blue focus:ring-brand-blue"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      <Button variant="ghost" onClick={resetFilters} className="w-full">
        Clear filters
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-3 py-4 sm:px-4">
      <section className="mb-4 flex items-center gap-4 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm">
        <img
          src={category.image}
          alt=""
          className="h-16 w-16 rounded-md object-cover"
        />

        <div>
          <p className="mb-1 text-xs font-semibold text-brand-blue">
            CMV MARKET CATEGORY
          </p>

          <h1 className="text-2xl font-extrabold">{category.name}</h1>

          <p className="text-sm text-text-muted">
            {loadingProducts ? 'Loading products...' : `${filteredProducts.length} products available`}
          </p>
        </div>
      </section>

      <div className="mb-4 flex items-center justify-between rounded-lg border border-border-subtle bg-surface p-3">
        <button
          onClick={() => setShowFilters(true)}
          className="flex items-center gap-2 rounded-md border border-border-color px-3 py-2 text-sm font-semibold lg:hidden"
        >
          <SlidersHorizontalIcon className="h-4 w-4" />
          Filters
        </button>

        <p className="hidden text-sm text-text-muted lg:block">
          Browse verified products from trusted sellers
        </p>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-md border border-border-color bg-surface px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        >
          <option value="featured">Most popular</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Highest rated</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden h-fit overflow-hidden rounded-lg border border-border-subtle shadow-sm lg:sticky lg:top-40 lg:block">
          <FilterPanel />
        </aside>

        <main>
          {loadingProducts ? (
            <div className="rounded-lg bg-surface py-20 text-center text-text-muted">
              Loading products...
            </div>
          ) : filteredProducts.length ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="rounded-lg bg-surface py-20 text-center">
              <p className="mb-4 text-text-muted">
                No products match these filters.
              </p>

              <Button onClick={resetFilters}>Clear filters</Button>
            </div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <button
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowFilters(false)}
              aria-label="Close filters"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-surface"
            >
              <FilterPanel />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
