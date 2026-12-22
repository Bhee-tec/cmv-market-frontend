
import React, { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BanknoteIcon,
  CheckIcon,
  CreditCardIcon,
  LandmarkIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '../contexts/CartContext';
import { sdk } from '../lib/medusa';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  formatCurrency,
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from '../utils/currency';

type PaymentMethod = 'card' | 'transfer' | 'ussd';

export function Checkout() {
  const { items, cartId } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('card');
  const [savingDelivery, setSavingDelivery] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const update =
    (key: keyof typeof formData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({
        ...formData,
        [key]: event.target.value,
      });
    };

  const currencyGroups = items.reduce<Record<string, number>>(
    (groups, item) => {
      const currency = (item.currency ?? 'EUR').toUpperCase();

      groups[currency] =
        (groups[currency] ?? 0) + item.price * item.quantity;

      return groups;
    },
    {}
  );

  const currencies = Object.keys(currencyGroups);
  const hasSingleCurrency = currencies.length === 1;
  const currency = hasSingleCurrency ? currencies[0] : undefined;

  const subtotal = hasSingleCurrency
    ? currencyGroups[currency!]
    : undefined;

  const isNaira = currency === 'NGN';

  const shipping =
    isNaira && subtotal !== undefined
      ? subtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE
      : 0;

  const vat =
    isNaira && subtotal !== undefined
      ? subtotal * 0.075
      : 0;

  const finalTotal =
    subtotal !== undefined
      ? subtotal + shipping + vat
      : undefined;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (step === 1) {
      if (!cartId) {
        toast.error(
          'Your cart could not be found. Please refresh and try again.'
        );
        return;
      }

      try {
        setSavingDelivery(true);

        await sdk.store.cart.update(cartId, {
          email: formData.email,
          shipping_address: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            address_1: formData.address,
            city: formData.city,
            province: formData.state,
            postal_code: formData.postalCode,
            country_code: 'ng',
            phone: formData.phone,
          },
        });

        toast.success('Delivery information saved.');
        setStep(2);
      } catch (error) {
        console.error(
          'Saving delivery information failed:',
          error
        );

        toast.error(
          error instanceof Error
            ? error.message
            : 'Could not save delivery information.'
        );
      } finally {
        setSavingDelivery(false);
      }

      return;
    }

    if (step === 2) {
      setStep(3);
      return;
    }

    toast.info(
      'Order placement will be available after payment integration.'
    );
  };

  const steps = ['Delivery', 'Payment', 'Review'];

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="mb-3 text-2xl font-bold">
          Your cart is empty
        </h1>

        <Button onClick={() => navigate('/')}>
          Continue shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 py-5 sm:px-4">
      <h1 className="mb-5 text-2xl font-extrabold">
        Secure checkout
      </h1>

      <div className="mb-6 flex items-center justify-center">
        {steps.map((label, index) => (
          <Fragment key={label}>
            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  step > index + 1
                    ? 'bg-success text-white'
                    : step === index + 1
                      ? 'bg-brand-blue text-white'
                      : 'bg-bg-tertiary text-text-muted'
                }`}
              >
                {step > index + 1 ? (
                  <CheckIcon className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </span>

              <span
                className={`hidden text-sm font-semibold sm:block ${
                  step === index + 1
                    ? 'text-brand-blue'
                    : 'text-text-muted'
                }`}
              >
                {label}
              </span>
            </div>

            {index < 2 && (
              <div
                className={`mx-3 h-0.5 w-10 sm:w-24 ${
                  step > index + 1
                    ? 'bg-success'
                    : 'bg-border-color'
                }`}
              />
            )}
          </Fragment>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-border-subtle bg-surface p-5 shadow-sm sm:p-7"
        >
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">
                  Delivery information
                </h2>

                <p className="text-sm text-text-muted">
                  Enter a Nigerian address where you can receive your order.
                </p>
              </div>

              <Input
                label="Email address"
                type="email"
                value={formData.email}
                onChange={update('email')}
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="First name"
                  value={formData.firstName}
                  onChange={update('firstName')}
                  required
                />

                <Input
                  label="Last name"
                  value={formData.lastName}
                  onChange={update('lastName')}
                  required
                />
              </div>

              <Input
                label="Phone number"
                type="tel"
                value={formData.phone}
                onChange={update('phone')}
                placeholder="0801 234 5678"
                required
              />

              <Input
                label="Street address"
                value={formData.address}
                onChange={update('address')}
                placeholder="House number and street"
                required
              />

              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="City / LGA"
                  value={formData.city}
                  onChange={update('city')}
                  placeholder="Ikeja"
                  required
                />

                <Input
                  label="State"
                  value={formData.state}
                  onChange={update('state')}
                  placeholder="Lagos"
                  required
                />

                <Input
                  label="Postal code (optional)"
                  value={formData.postalCode}
                  onChange={update('postalCode')}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold">
                  Choose payment method
                </h2>

                <p className="text-sm text-text-muted">
                  Payment processing will be connected after the Medusa order flow.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    id: 'card' as const,
                    label: 'Card',
                    icon: CreditCardIcon,
                  },
                  {
                    id: 'transfer' as const,
                    label: 'Bank transfer',
                    icon: LandmarkIcon,
                  },
                  {
                    id: 'ussd' as const,
                    label: 'USSD',
                    icon: SmartphoneIcon,
                  },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex items-center gap-2 rounded-lg border p-4 text-left text-sm font-semibold ${
                      paymentMethod === id
                        ? 'border-brand-blue bg-blue-50 text-brand-blue dark:bg-blue-950/30'
                        : 'border-border-color'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </button>
                ))}
              </div>

              <div className="rounded-lg bg-bg-secondary p-4 text-sm">
                <BanknoteIcon className="mb-2 h-6 w-6" />

                <strong>
                  {paymentMethod === 'card'
                    ? 'Card payment'
                    : paymentMethod === 'transfer'
                      ? 'Bank transfer'
                      : 'USSD payment'}
                </strong>

                <p className="mt-1 text-text-muted">
                  Secure payment instructions will be provided when the payment provider is integrated.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">
                  Review and place order
                </h2>

                <p className="text-sm text-text-muted">
                  Confirm your delivery and payment details.
                </p>
              </div>

              <div className="rounded-lg bg-bg-secondary p-4">
                <h3 className="mb-2 text-sm font-bold">
                  Deliver to
                </h3>

                <p className="text-sm text-text-secondary">
                  {formData.firstName} {formData.lastName}
                  <br />
                  {formData.address}
                  <br />
                  {formData.city}, {formData.state} {formData.postalCode}
                  <br />
                  {formData.phone}
                  <br />
                  {formData.email}
                </p>
              </div>

              <div className="rounded-lg bg-bg-secondary p-4">
                <h3 className="mb-2 text-sm font-bold">
                  Payment method
                </h3>

                <p className="text-sm capitalize text-text-secondary">
                  {paymentMethod === 'card'
                    ? 'Card'
                    : paymentMethod === 'transfer'
                      ? 'Bank transfer'
                      : 'USSD'}
                </p>
              </div>
            </div>
          )}

          <div className="mt-7 flex gap-3">
            {step > 1 && (
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  setStep((step - 1) as 1 | 2 | 3)
                }
              >
                Back
              </Button>
            )}

            <Button
              type="submit"
              className="flex-1"
              disabled={savingDelivery}
            >
              {savingDelivery
                ? 'Saving delivery information...'
                : step === 3
                  ? 'Continue to order'
                  : 'Continue'}
            </Button>
          </div>
        </form>

        <aside className="h-fit rounded-lg border border-border-subtle bg-surface p-5 shadow-sm lg:sticky lg:top-40">
          <h2 className="mb-4 text-lg font-bold">
            Your order
          </h2>

          <div className="max-h-60 space-y-3 overflow-y-auto">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.selectedVariantId ?? 'default'}-${item.selectedColor ?? ''}-${item.selectedSize ?? ''}`}
                className="flex gap-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {item.name}
                  </p>

                  <p className="text-xs text-text-muted">
                    Qty {item.quantity}
                  </p>

                  {(item.selectedColor || item.selectedSize) && (
                    <p className="text-xs text-text-muted">
                      {item.selectedColor}
                      {item.selectedColor && item.selectedSize
                        ? ' • '
                        : ''}
                      {item.selectedSize}
                    </p>
                  )}
                </div>

                <p className="text-sm font-bold">
                  {formatCurrency(
                    item.price * item.quantity,
                    item.currency ?? 'EUR'
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-border-color pt-4 text-sm">
            {Object.entries(currencyGroups).map(
              ([groupCurrency, amount]) => (
                <div
                  key={groupCurrency}
                  className="flex justify-between"
                >
                  <span className="text-text-muted">
                    Subtotal ({groupCurrency})
                  </span>

                  <span>
                    {formatCurrency(amount, groupCurrency)}
                  </span>
                </div>
              )
            )}

            {isNaira && (
              <>
                <div className="flex justify-between">
                  <span className="text-text-muted">
                    Delivery
                  </span>

                  <span>
                    {shipping
                      ? formatCurrency(shipping, 'NGN')
                      : 'FREE'}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-text-muted">
                    VAT (7.5%)
                  </span>

                  <span>
                    {formatCurrency(vat, 'NGN')}
                  </span>
                </div>

                <div className="flex justify-between border-t border-border-color pt-3 text-lg font-extrabold">
                  <span>Total</span>

                  <span>
                    {formatCurrency(finalTotal!, 'NGN')}
                  </span>
                </div>
              </>
            )}

            {!isNaira && (
              <p className="border-t border-border-color pt-3 text-xs text-text-muted">
                Delivery fees, taxes and final payment totals will be calculated using the configured backend currency and checkout settings.
              </p>
            )}
          </div>

          <p className="mt-4 flex gap-2 text-xs text-text-muted">
            <ShieldCheckIcon className="h-4 w-4 shrink-0 text-success" />
            Your details and payment are protected.
          </p>
        </aside>
      </div>
    </div>
  );
}
