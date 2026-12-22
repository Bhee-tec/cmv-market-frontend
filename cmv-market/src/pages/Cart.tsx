
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheckIcon,
  ShoppingBagIcon,
  TrashIcon,
  TruckIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/Button';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { Input } from '../components/ui/Input';
import { formatCurrency } from '../utils/currency';

export function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const currency = items[0]?.currency || 'EUR';

  const formattedTotal = formatCurrency(total, currency);

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBagIcon className="mx-auto mb-5 h-20 w-20 text-text-muted" />

        <h1 className="mb-2 text-2xl font-bold">
          Your cart is empty
        </h1>

        <p className="mb-7 text-text-muted">
          Explore thousands of products and add your favourites.
        </p>

        <Link to="/">
          <Button>Continue shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 py-5 sm:px-4">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">
            Shopping cart
          </h1>

          <p className="text-sm text-text-muted">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <Link
          to="/"
          className="text-sm font-semibold text-brand-blue"
        >
          Continue shopping
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-3">
          {items.map((item) => (
            <article
              key={`${item.id}-${item.selectedVariantId ?? 'default'}-${item.selectedColor ?? ''}-${item.selectedSize ?? ''}`}
              className="rounded-lg border border-border-subtle bg-surface p-3 shadow-sm sm:p-4"
            >
              <div className="flex gap-3 sm:gap-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-md object-cover sm:h-32 sm:w-32"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="line-clamp-2 text-sm font-semibold sm:text-base">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-xs text-text-muted">
                        Sold by {item.brand} Official Store
                      </p>

                      {(item.selectedColor || item.selectedSize) && (
                        <p className="mt-1 text-xs text-text-muted">
                          {item.selectedColor}
                          {item.selectedColor && item.selectedSize
                            ? ' • '
                            : ''}
                          {item.selectedSize}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(
                          item.id,
                          item.selectedVariantId,
                          item.selectedColor,
                          item.selectedSize
                        )
                      }
                      className="rounded p-2 text-error hover:bg-rose-50"
                      aria-label="Remove item"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <QuantityStepper
                      value={item.quantity}
                      onChange={(quantity) =>
                        updateQuantity(
                          item.id,
                          quantity,
                          item.selectedVariantId,
                          item.selectedColor,
                          item.selectedSize
                        )
                      }
                    />

                    <p className="text-base font-extrabold sm:text-lg">
                      {formatCurrency(
                        item.price * item.quantity,
                        item.currency || currency
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface p-4 text-sm">
            <TruckIcon className="h-6 w-6 text-brand-blue" />

            <div>
              <strong>Nationwide delivery</strong>

              <p className="text-text-muted">
                Delivery fees and timing will be calculated at checkout.
              </p>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-border-subtle bg-surface p-5 shadow-sm lg:sticky lg:top-40">
          <h2 className="mb-5 text-lg font-bold">
            Order summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">Subtotal</span>
              <span>{formattedTotal}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-text-muted">Delivery</span>
              <span className="text-text-muted">
                Calculated at checkout
              </span>
            </div>

            <div className="flex justify-between border-t border-border-color pt-4 text-lg font-extrabold">
              <span>Total</span>
              <span>{formattedTotal}</span>
            </div>
          </div>

          <div className="my-5 flex gap-2">
            <Input
              value={couponCode}
              onChange={(event) => setCouponCode(event.target.value)}
              placeholder="Voucher code"
            />

            <Button
              variant="secondary"
              onClick={() =>
                toast.info('Voucher codes are not available yet.')
              }
              disabled={!couponCode.trim()}
            >
              Apply
            </Button>
          </div>

          <Button
            onClick={() => navigate('/checkout')}
            size="lg"
            className="w-full"
          >
            Proceed to checkout
          </Button>

          <p className="mt-4 flex items-start gap-2 text-xs text-text-muted">
            <ShieldCheckIcon className="h-4 w-4 shrink-0 text-success" />
            Payments are encrypted and securely processed.
          </p>
        </aside>
      </div>
    </div>
  );
}
