
import React, { useEffect, useState } from 'react';
import {
  BellIcon,
  CreditCardIcon,
  HeartIcon,
  MapPinIcon,
  PackageIcon,
  UserIcon,
  LogOutIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { sdk } from '../lib/medusa';

type Tab =
  | 'orders'
  | 'wishlist'
  | 'addresses'
  | 'payment'
  | 'notifications'
  | 'profile';

type Customer = {
  id: string;
  first_name?: string | null;
  last_name?: string | null;
  email?: string;
  phone?: string | null;
};

export function AccountDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [message, setMessage] = useState('');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const tabs = [
    { id: 'orders' as Tab, label: 'Orders', icon: PackageIcon },
    { id: 'wishlist' as Tab, label: 'Wishlist', icon: HeartIcon },
    { id: 'addresses' as Tab, label: 'Addresses', icon: MapPinIcon },
    { id: 'payment' as Tab, label: 'Payment', icon: CreditCardIcon },
    { id: 'notifications' as Tab, label: 'Notifications', icon: BellIcon },
    { id: 'profile' as Tab, label: 'Profile', icon: UserIcon },
  ];

  useEffect(() => {
    const loadCustomer = async () => {
      try {
        const response = await sdk.store.customer.retrieve();
        const currentCustomer = response.customer;

        setCustomer(currentCustomer);
        setFirstName(currentCustomer.first_name ?? '');
        setLastName(currentCustomer.last_name ?? '');
        setEmail(currentCustomer.email ?? '');
        setPhone(currentCustomer.phone ?? '');
      } catch {
        navigate('/login', { replace: true });
      } finally {
        setLoading(false);
      }
    };

    loadCustomer();
  }, [navigate]);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await sdk.auth.logout();
      setCustomer(null);
      navigate('/login', { replace: true });
    } catch {
      setMessage('Unable to log out. Please try again.');
      setLoggingOut(false);
    }
  };

  const handleProfileUpdate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const response = await sdk.store.customer.update({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        phone: phone.trim(),
      });

      setCustomer(response.customer);
      setMessage('Profile updated successfully.');
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to update your profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        Loading your account...
      </div>
    );
  }

  if (!customer) return null;

  return (
    <div className="container mx-auto px-3 py-5 sm:px-4">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border-subtle bg-surface p-4 shadow-sm">
        <div>
          <p className="mb-1 text-xs font-bold text-brand-blue">
            CUSTOMER ACCOUNT
          </p>
          <h1 className="text-2xl font-extrabold">My account</h1>
          <p className="mt-1 text-sm text-text-muted">
            Welcome, {customer.first_name || customer.email}
          </p>
        </div>

        <Button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <span className="flex items-center gap-2">
            <LogOutIcon className="h-4 w-4" />
            {loggingOut ? 'Logging out...' : 'Logout'}
          </span>
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit overflow-x-auto rounded-lg border border-border-subtle bg-surface p-2 shadow-sm lg:sticky lg:top-40">
          <nav className="flex min-w-max gap-1 lg:min-w-0 lg:flex-col">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors duration-150 ease-out lg:w-full ${
                  activeTab === id
                    ? 'bg-brand-blue text-white'
                    : 'text-text-primary hover:bg-bg-secondary'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="rounded-lg border border-border-subtle bg-surface p-4 shadow-sm sm:p-6">
          {activeTab === 'orders' && (
            <section>
              <h2 className="mb-4 text-xl font-bold">Order history</h2>
              <p className="text-sm text-text-muted">
                Your orders will appear here.
              </p>
            </section>
          )}

          {activeTab === 'wishlist' && (
            <section>
              <h2 className="mb-3 text-xl font-bold">My wishlist</h2>
              <p className="text-sm text-text-muted">
                Products you save will appear here for quick access.
              </p>
            </section>
          )}

          {activeTab === 'addresses' && (
            <section>
              <h2 className="mb-4 text-xl font-bold">Saved addresses</h2>
              <p className="text-sm text-text-muted">
                Your saved delivery addresses will appear here.
              </p>
            </section>
          )}

          {activeTab === 'payment' && (
            <section>
              <h2 className="mb-4 text-xl font-bold">Payment methods</h2>
              <p className="text-sm text-text-muted">
                Your saved payment methods will appear here.
              </p>
            </section>
          )}

          {activeTab === 'notifications' && (
            <section>
              <h2 className="mb-4 text-xl font-bold">
                Notification preferences
              </h2>

              <div className="space-y-2">
                {[
                  'Order updates',
                  'Promotional emails',
                  'Product recommendations',
                  'Price drop alerts',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center justify-between rounded-lg bg-bg-secondary p-4"
                  >
                    <span className="text-sm font-medium">{item}</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-5 w-5 rounded border-border-color text-brand-blue focus:ring-brand-blue"
                    />
                  </label>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'profile' && (
            <section>
              <h2 className="mb-4 text-xl font-bold">Profile settings</h2>

              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="First name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                  />

                  <Input
                    label="Last name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                  />
                </div>

                <Input
                  label="Email"
                  type="email"
                  value={email}
                  disabled
                />

                <Input
                  label="Phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />

                {message && (
                  <p className="text-sm text-text-secondary">{message}</p>
                )}

                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save changes'}
                </Button>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
