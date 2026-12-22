
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  HeartIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  TruckIcon,
} from 'lucide-react';
import { toast } from 'sonner';

import { products } from '../data/mockData';
import type { Product } from '../data/mockData';
import { getProducts } from '../services/product';
import { adaptMedusaProduct } from '../services/productAdapter';

import { Button } from '../components/ui/Button';
import { PriceTag } from '../components/ui/PriceTag';
import { Rating } from '../components/ui/Rating';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { ProductCarousel } from '../components/product/ProductCarousel';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

export function ProductDetails() {
  const { id } = useParams();

  const [medusaProducts, setMedusaProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>();
  const [selectedSize, setSelectedSize] = useState<string>();
  const [activeTab, setActiveTab] = useState<
    'description' | 'specs' | 'reviews'
  >('description');

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    getProducts()
      .then((data) => {
        const adaptedProducts = data.map(adaptMedusaProduct);
        setMedusaProducts(adaptedProducts);
      })
      .catch((error) => {
        console.error('Medusa product details error:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const product =
    medusaProducts.find((item) => item.id === id) ??
    products.find((item) => item.id === id);

  if (loading && !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-text-muted">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Product not found</h1>
        <Link to="/">
          <Button>Back to home</Button>
        </Link>
      </div>
    );
  }

  const productImages = product.images.length
    ? product.images
    : [product.image];

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 6);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (product.variants?.length) {
      if (product.colors?.length && !selectedColor) {
        toast.error('Please select a colour');
        return;
      }

      if (product.sizes?.length && !selectedSize) {
        toast.error('Please select a size');
        return;
      }

      const selectedVariant = product.variants.find((variant) => {
        const matchesColor =
          !product.colors?.length ||
          variant.options.Color === selectedColor;

        const matchesSize =
          !product.sizes?.length ||
          variant.options.Size === selectedSize;

        return matchesColor && matchesSize;
      });

      if (!selectedVariant) {
        toast.error('This product combination is unavailable');
        return;
      }

      addToCart(
        {
          ...product,
          selectedVariantId: selectedVariant.id,
        },
        quantity,
        selectedColor,
        selectedSize
      );

      return;
    }

    addToCart(product, quantity, selectedColor, selectedSize);
  };

  return (
    <div className="container mx-auto px-3 py-5 sm:px-4">
      <nav className="mb-5 flex min-w-0 items-center gap-2 overflow-hidden text-xs text-text-muted">
        <Link to="/" className="hover:text-brand-blue">
          Home
        </Link>
        <span>/</span>
        <Link
          to={`/category/${product.category}`}
          className="capitalize hover:text-brand-blue"
        >
          {product.category.replace('-', ' ')}
        </Link>
        <span>/</span>
        <span className="truncate text-text-primary">
          {product.name}
        </span>
      </nav>

      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="lg:sticky lg:top-40 lg:h-fit">
          <div className="mb-3 aspect-square overflow-hidden rounded-lg border border-border-subtle bg-white">
            <img
              src={productImages[selectedImage] ?? product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {productImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 transition-[border-color] duration-150 ease-out ${
                  selectedImage === index
                    ? 'border-brand-blue'
                    : 'border-border-subtle'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-brand-blue">
            {product.brand} • Official Store
          </p>

          <h1 className="mb-3 text-2xl font-extrabold leading-tight sm:text-3xl">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <Rating
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />

            <span className="rounded bg-blue-50 px-2 py-1 text-xs font-bold text-brand-blue dark:bg-blue-950/30">
              Verified product
            </span>
          </div>

          <div className="my-5">
            <PriceTag
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              size="lg"
              currency={product.currency ?? 'NGN'}
            />
          </div>

          <p className="mb-5 text-sm leading-6 text-text-secondary">
            {product.description}
          </p>

          {product.colors?.length ? (
            <div className="mb-5">
              <p className="mb-2 text-sm font-bold">Colour</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-lg border-2 px-3 py-2 text-sm transition-[border-color,background-color] duration-150 ease-out ${
                      selectedColor === color
                        ? 'border-brand-blue bg-blue-50 text-brand-blue dark:bg-blue-950/30'
                        : 'border-border-color'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {product.sizes?.length ? (
            <div className="mb-5">
              <p className="mb-2 text-sm font-bold">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-lg border-2 px-3 py-2 text-sm transition-[border-color,background-color] duration-150 ease-out ${
                      selectedSize === size
                        ? 'border-brand-blue bg-blue-50 text-brand-blue dark:bg-blue-950/30'
                        : 'border-border-color'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mb-5">
            <p className="mb-2 text-sm font-bold">Quantity</p>
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
            />
          </div>

          <div className="mb-6 flex gap-3">
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="flex-1"
            >
              <ShoppingCartIcon className="mr-2 h-5 w-5" />
              Add to cart
            </Button>

            <Button
              onClick={() => toggleWishlist(product)}
              variant={inWishlist ? 'primary' : 'secondary'}
              size="lg"
              aria-label="Toggle wishlist"
            >
              <HeartIcon
                className={`h-5 w-5 ${
                  inWishlist ? 'fill-current' : ''
                }`}
              />
            </Button>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle sm:grid-cols-3">
            <div className="flex items-start gap-3 bg-surface p-4">
              <TruckIcon className="h-5 w-5 shrink-0 text-brand-blue" />
              <div>
                <p className="text-sm font-semibold">Free delivery</p>
                <p className="text-xs text-text-muted">
                  Orders from ₦50,000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-surface p-4">
              <RefreshCwIcon className="h-5 w-5 shrink-0 text-brand-blue" />
              <div>
                <p className="text-sm font-semibold">Easy returns</p>
                <p className="text-xs text-text-muted">
                  Up to 30 days
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-surface p-4">
              <ShieldCheckIcon className="h-5 w-5 shrink-0 text-brand-blue" />
              <div>
                <p className="text-sm font-semibold">Secure payment</p>
                <p className="text-xs text-text-muted">
                  Card, transfer or USSD
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mb-8 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm sm:p-6">
        <div className="mb-6 flex gap-2 overflow-x-auto border-b border-border-subtle">
          {(['description', 'specs', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold capitalize ${
                activeTab === tab
                  ? 'border-brand-blue text-brand-blue'
                  : 'border-transparent text-text-muted'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <p className="leading-7 text-text-secondary">
            {product.description}
          </p>
        )}

        {activeTab === 'specs' && (
          <div className="grid gap-3 md:grid-cols-2">
            {Object.entries(product.specs).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between gap-4 rounded-md bg-bg-secondary p-3 text-sm"
              >
                <span className="font-semibold">{key}</span>
                <span className="text-right text-text-secondary">
                  {value}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="mb-5 flex items-center gap-5 rounded-lg bg-bg-secondary p-4">
              <strong className="text-3xl">{product.rating}</strong>
              <div>
                <Rating rating={product.rating} showCount={false} />
                <p className="mt-1 text-xs text-text-muted">
                  Based on {product.reviewCount} verified reviews
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <article
                  key={item}
                  className="rounded-lg border border-border-subtle p-4"
                >
                  <div className="mb-2 flex justify-between">
                    <strong className="text-sm">
                      Verified customer
                    </strong>
                    <span className="text-xs text-text-muted">
                      2 days ago
                    </span>
                  </div>

                  <Rating rating={5} showCount={false} size="sm" />

                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    Great value and exactly as described. Delivery was
                    quick and the product arrived in good condition.
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {relatedProducts.length > 0 && (
        <ProductCarousel
          products={relatedProducts}
          title="You may also like"
        />
      )}
    </div>
  );
}