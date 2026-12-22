
import { Link } from 'react-router-dom';
import {
  EyeIcon,
  HeartIcon,
  ShoppingCartIcon,
  TruckIcon,
} from 'lucide-react';
import { Product } from '../../data/mockData';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { Badge } from '../ui/Badge';
import { PriceTag } from '../ui/PriceTag';
import { Rating } from '../ui/Rating';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const inWishlist = isInWishlist(product.id);
  const hasVariants = Boolean(product.variants?.length);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-sm transition-[box-shadow,border-color] duration-200 ease-out hover:border-border-color hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-white">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {product.badges?.length ? (
          <div className="absolute left-2 top-2 flex flex-wrap gap-1">
            {product.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} type={badge} />
            ))}
          </div>
        ) : null}

        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button
            onClick={() => toggleWishlist(product)}
            className={`rounded-full border border-border-subtle p-2 shadow-sm transition-colors ${
              inWishlist
                ? 'bg-error text-white'
                : 'bg-white text-gray-700 hover:text-error'
            }`}
            aria-label={
              inWishlist ? 'Remove from wishlist' : 'Add to wishlist'
            }
          >
            <HeartIcon
              className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`}
            />
          </button>

          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="hidden rounded-full border border-border-subtle bg-white p-2 text-gray-700 shadow-sm hover:text-brand-blue sm:block"
              aria-label="Quick view"
            >
              <EyeIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <p className="mb-1 truncate text-[11px] font-medium text-text-muted">
          {product.brand} • Official Store
        </p>

        <Link
          to={`/product/${product.id}`}
          className="mb-2 line-clamp-2 min-h-10 text-sm font-medium leading-5 hover:text-brand-blue"
        >
          {product.name}
        </Link>

        <PriceTag
          price={product.price}
          originalPrice={product.originalPrice}
          discount={product.discount}
          size="sm"
          currency={product.currency ?? 'NGN'}
        />

        <div className="mt-2">
          <Rating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="sm"
          />
        </div>

        <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-success">
          <TruckIcon className="h-3.5 w-3.5" />
          Delivery from ₦3,500
        </p>

        {hasVariants ? (
          <Link
            to={`/product/${product.id}`}
            className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-2 text-xs font-bold text-white transition-colors duration-150 ease-out hover:bg-brand-blue-hover"
          >
            Select options
          </Link>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-2 text-xs font-bold text-white transition-colors duration-150 ease-out hover:bg-brand-blue-hover"
          >
            <ShoppingCartIcon className="h-4 w-4" />
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}
