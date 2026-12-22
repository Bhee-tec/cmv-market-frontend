
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  EyeIcon,
  EyeOffIcon,
  MailIcon,
  LockIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { SocialButtons } from '../components/auth/SocialButtons';
import { Button } from '../components/ui/Button';
import { sdk } from '../lib/medusa';

export function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await sdk.auth.login('customer', 'emailpass', {
        email: email.trim().toLowerCase(),
        password,
      });

      const { customer } = await sdk.store.customer.retrieve();

      if (!customer) {
        throw new Error('Unable to retrieve your customer account.');
      }

      toast.success('Welcome back!');
      navigate('/account');
    } catch (error: any) {
      console.error('Customer login error:', error);

      toast.error(
        error?.message || 'Invalid email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your CMV Market account to continue shopping."
      visualHeadline="Welcome back to CMV Market."
      visualSubtext="Pick up where you left off — your cart, wishlist, and orders are waiting."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Email address
          </label>

          <div className="relative">
            <MailIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border-color bg-surface py-3 pl-12 pr-4 text-text-primary placeholder-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-text-primary"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-sm font-medium text-brand-blue hover:text-brand-blue-hover"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-border-color bg-surface py-3 pl-12 pr-12 text-text-primary placeholder-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
              autoComplete="current-password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted transition-colors hover:text-text-primary"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-border-color text-brand-blue focus:ring-brand-blue"
          />

          <span className="text-sm text-text-secondary">
            Keep me signed in for 30 days
          </span>
        </label>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-border-color" />
        <span className="text-sm text-text-muted">or continue with</span>
        <div className="h-px flex-1 bg-border-color" />
      </div>

      <SocialButtons action="Sign in" />

      <p className="mt-8 text-center text-text-secondary">
        New to CMV Market?{' '}
        <Link
          to="/signup"
          className="font-semibold text-brand-blue hover:text-brand-blue-hover"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
