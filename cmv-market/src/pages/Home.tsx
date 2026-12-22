
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheckIcon,
  HeadphonesIcon,
  MapPinIcon,
  ShoppingCartIcon,
  ShieldCheckIcon as SecureIcon,
  TruckIcon,
} from 'lucide-react';

import { Hero } from '../components/home/Hero';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { FlashSaleSection } from '../components/home/FlashSaleSection';
import { ProductCarousel } from '../components/product/ProductCarousel';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { PriceTag } from '../components/ui/PriceTag';
import { Rating } from '../components/ui/Rating';

import {
  featuredProducts,
  trendingProducts,
  newArrivals,
  bestSellers,
  Product,
  brands,
} from '../data/mockData';

import { useCart } from '../contexts/CartContext';
import { getProducts } from '../services/product';
import { adaptMedusaProduct } from '../services/productAdapter';

export function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [medusaProducts, setMedusaProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    getProducts()
      .then((products) => {
        const adaptedProducts = products.map(adaptMedusaProduct);

        setMedusaProducts(adaptedProducts);

        console.log('CMV Market live products:', adaptedProducts);
      })
      .catch((error) => {
        console.error('Medusa API error:', error);
      })
      .finally(() => {
        setLoadingProducts(false);
      });
  }, []);

  const topProducts = medusaProducts.length ? medusaProducts : featuredProducts;
  const popularProducts = medusaProducts.length ? medusaProducts : trendingProducts;
  const sellerProducts = medusaProducts.length ? medusaProducts : bestSellers;
  const arrivalProducts = medusaProducts.length ? medusaProducts : newArrivals;

  return (
    <div className="container mx-auto px-3 py-4 sm:px-4">
      <Hero />

      <CategoryShowcase />

      <FlashSaleSection />

      <div className="mb-5">
        <ProductCarousel
          products={topProducts}
          title={loadingProducts ? 'Loading products...' : 'Top picks for you'}
          onQuickView={setQuickViewProduct}
        />
      </div>

      <section className="mb-5 grid gap-3 md:grid-cols-3">
        <Link
          to="/category/electronics"
          className="relative min-h-40 overflow-hidden rounded-lg bg-brand-blue p-5 text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800"
            alt="Electronics deals"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="relative">
            <p className="mb-2 text-xs font-bold">TECH WEEK</p>
            <h2 className="mb-1 text-xl font-extrabold">Electronics deals</h2>
            <p className="text-sm text-blue-100">
              Save on phones, laptops and audio
            </p>
          </div>
        </Link>

        <Link
          to="/category/home-living"
          className="relative min-h-40 overflow-hidden rounded-lg bg-slate-900 p-5 text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"
            alt="Home essentials"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative">
            <p className="mb-2 text-xs font-bold">HOME REFRESH</p>
            <h2 className="mb-1 text-xl font-extrabold">
              Everyday essentials
            </h2>
            <p className="text-sm text-slate-200">
              Practical upgrades for every room
            </p>
          </div>
        </Link>

        <Link
          to="/category/groceries"
          className="relative min-h-40 overflow-hidden rounded-lg bg-emerald-800 p-5 text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Groceries"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="relative">
            <p className="mb-2 text-xs font-bold">STOCK UP</p>
            <h2 className="mb-1 text-xl font-extrabold">
              Groceries & pantry
            </h2>
            <p className="text-sm text-emerald-100">
              Convenient delivery to your door
            </p>
          </div>
        </Link>
      </section>

      <div className="mb-5">
        <ProductCarousel
          products={popularProducts}
          title="Popular right now"
          onQuickView={setQuickViewProduct}
        />
      </div>

      <div className="mb-5">
        <ProductCarousel
          products={sellerProducts}
          title="Best sellers"
          onQuickView={setQuickViewProduct}
        />
      </div>

      <section className="mb-5 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-bold">Official stores</h2>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to="/brands"
              className="flex h-20 items-center justify-center rounded-md border border-border-subtle bg-white p-3 hover:border-brand-blue"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-12 object-contain"
              />
            </Link>
          ))}
        </div>
      </section>

      <div className="mb-5">
        <ProductCarousel
          products={arrivalProducts}
          title="New arrivals"
          onQuickView={setQuickViewProduct}
        />
      </div>

      <section className="grid gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: TruckIcon,
            title: 'Nationwide delivery',
            text: 'Reliable delivery across Nigeria',
          },
          {
            icon: SecureIcon,
            title: 'Secure payments',
            text: 'Card, transfer, Verve and USSD',
          },
          {
            icon: BadgeCheckIcon,
            title: 'Quality checked',
            text: 'Trusted sellers and official stores',
          },
          {
            icon: HeadphonesIcon,
            title: 'Local support',
            text: 'Help when you need it',
          },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3 bg-surface p-4">
            <Icon className="h-7 w-7 shrink-0 text-brand-blue" />
            <div>
              <h3 className="text-sm font-bold">{title}</h3>
              <p className="text-xs text-text-muted">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <Modal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        title="Quick view"
        size="lg"
      >
        {quickViewProduct && (
          <div className="grid gap-6 md:grid-cols-2">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="aspect-square w-full rounded-lg object-cover"
            />

            <div>
              <p className="mb-1 text-xs font-semibold text-text-muted">
                {quickViewProduct.brand} • Official Store
              </p>

              <h3 className="mb-3 text-2xl font-bold">
                {quickViewProduct.name}
              </h3>

              <Rating
                rating={quickViewProduct.rating}
                reviewCount={quickViewProduct.reviewCount}
              />

              <div className="my-5">
                <PriceTag
                  price={quickViewProduct.price}
                  originalPrice={quickViewProduct.originalPrice}
                  discount={quickViewProduct.discount}
                  currency={quickViewProduct.currency ?? 'NGN'}
                  size="lg"
                />
              </div>

              <p className="mb-6 text-sm leading-6 text-text-secondary">
                {quickViewProduct.description}
              </p>

              <Button
                onClick={() => {
                  addToCart(quickViewProduct);
                  setQuickViewProduct(null);
                }}
                className="w-full"
              >
                <ShoppingCartIcon className="mr-2 h-5 w-5" />
                Add to cart
              </Button>

              <p className="mt-3 flex items-center gap-2 text-xs text-text-muted">
                <MapPinIcon className="h-4 w-4" />
                Delivery fees are calculated by location
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
