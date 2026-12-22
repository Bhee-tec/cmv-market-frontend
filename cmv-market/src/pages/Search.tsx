
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SearchIcon, SlidersHorizontalIcon } from 'lucide-react';

import { products } from '../data/mockData';
import type { Product } from '../data/mockData';
import { ProductGrid } from '../components/product/ProductGrid';
import { getProducts } from '../services/product';
import { adaptMedusaProduct } from '../services/productAdapter';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get('q') || '';

  const [localQuery, setLocalQuery] = useState(query);
  const [medusaProducts, setMedusaProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLocalQuery(query);
  }, [query]);

  useEffect(() => {
    getProducts()
      .then((response) => {
        setMedusaProducts(response.map(adaptMedusaProduct));
      })
      .catch((error) => {
        console.error('Medusa search error:', error);
        setMedusaProducts(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const availableProducts = medusaProducts ?? products;

  const results = availableProducts.filter((product) => {
    const searchText = [
      product.name,
      product.brand,
      product.category,
      product.description,
    ]
      .join(' ')
      .toLowerCase();

    return searchText.includes(query.toLowerCase());
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();

    navigate(`/search?q=${encodeURIComponent(localQuery.trim())}`);
  };

  return (
    <div className="container mx-auto px-3 py-5 sm:px-4">
      <section className="mb-4 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm">
        <p className="mb-1 text-xs font-bold text-brand-blue">
          SEARCH CMV MARKET
        </p>

        <h1 className="text-xl font-extrabold sm:text-2xl">
          {query
            ? `Results for “${query}”`
            : 'Find products across every category'}
        </h1>

        <p className="mt-1 text-sm text-text-muted">
          {loading ? 'Searching products...' : `${results.length} products found`}
        </p>

        <form
          onSubmit={submit}
          className="relative mt-4 max-w-2xl"
        >
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-text-muted" />

          <input
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
            placeholder="Search phones, appliances, groceries and more"
            className="h-11 w-full rounded-lg border border-border-color bg-bg-primary pl-10 pr-24 text-sm focus:border-brand-blue focus:outline-none"
          />

          <button
            type="submit"
            className="absolute right-1 top-1 h-9 rounded-md bg-brand-blue px-4 text-sm font-bold text-white"
          >
            Search
          </button>
        </form>
      </section>

      <div className="mb-4 flex items-center justify-between rounded-lg border border-border-subtle bg-surface p-3">
        <p className="text-sm text-text-muted">
          Showing the most relevant products first
        </p>

        <button
          type="button"
          className="flex items-center gap-2 text-sm font-semibold text-brand-blue"
        >
          <SlidersHorizontalIcon className="h-4 w-4" />
          Filter
        </button>
      </div>

      {loading ? (
        <div className="rounded-lg border border-border-subtle bg-surface py-20 text-center text-text-muted">
          Loading products...
        </div>
      ) : results.length ? (
        <ProductGrid products={results} />
      ) : (
        <div className="rounded-lg border border-border-subtle bg-surface py-20 text-center">
          <SearchIcon className="mx-auto mb-4 h-12 w-12 text-text-muted" />

          <h2 className="mb-2 text-xl font-bold">
            No products found
          </h2>

          <p className="text-sm text-text-muted">
            Check the spelling or try a broader search.
          </p>
        </div>
      )}
    </div>
  );
}
