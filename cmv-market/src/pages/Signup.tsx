
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  EyeIcon,
  EyeOffIcon,
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
  CheckIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { SocialButtons } from '../components/auth/SocialButtons';
import { Button } from '../components/ui/Button';
import { sdk } from '../lib/medusa';

export function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const passwordStrength = (() => {
    const p = form.password;

    if (!p) return 0;

    let score = 0;

    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    return score;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][passwordStrength];

  const strengthColor = [
    'bg-border-color',
    'bg-error',
    'bg-warning',
    'bg-brand-blue',
    'bg-success',
  ][passwordStrength];

  const passwordsMatch =
    Boolean(form.password && form.confirm) &&
    form.password === form.confirm;

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({
        ...form,
        [key]: e.target.value,
      });
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    if (!terms) {
      toast.error('Please accept the terms to continue');
      return;
    }

    if (!passwordsMatch) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordStrength < 2) {
      toast.error('Please choose a stronger password');
      return;
    }

    const nameParts = form.name.trim().split(/\s+/);

    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || '';

    const email = form.email.trim().toLowerCase();

    setLoading(true);

    try {
      await sdk.auth.register('customer', 'emailpass', {
        email,
        password: form.password,
      });

      await sdk.store.customer.create({
        email,
        first_name: firstName,
        last_name: lastName,
        phone: form.phone.trim(),
      });

      await sdk.auth.login('customer', 'emailpass', {
        email,
        password: form.password,
      });

      toast.success('Your CMV Market account has been created!');

      navigate('/account');
    } catch (error: any) {
      console.error('Customer registration error:', error);

      toast.error(
        error?.message || 'Unable to create your account. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join CMV Market in seconds and unlock exclusive deals, faster checkout, and free shipping."
      visualHeadline="Start shopping smarter today."
      visualSubtext="Get personalized recommendations, exclusive member pricing, and lightning-fast checkout."
    >
      <SocialButtons action="Sign up" />

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-border-color" />
        <span className="text-sm text-text-muted">or sign up with email</span>
        <div className="h-px flex-1 bg-border-color" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">
            Full name
          </label>

          <div className="relative">
            <UserIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              type="text"
              required
              value={form.name}
              onChange={update('name')}
              placeholder="Jane Doe"
              className="h-11 w-full rounded-lg border border-border-color bg-surface pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
              autoComplete="name"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">
            Email
          </label>

          <div className="relative">
            <MailIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              type="email"
              required
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-border-color bg-surface pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">
            Phone number
          </label>

          <div className="relative">
            <PhoneIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              type="tel"
              required
              value={form.phone}
              onChange={update('phone')}
              placeholder="+234 801 234 5678"
              className="w-full rounded-xl border border-border-color bg-surface py-3 pl-12 pr-4 text-text-primary placeholder-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
              autoComplete="tel"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">
            Password
          </label>

          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={form.password}
              onChange={update('password')}
              placeholder="Create a strong password"
              className="w-full rounded-xl border border-border-color bg-surface py-3 pl-12 pr-12 text-text-primary placeholder-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
              autoComplete="new-password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted transition-colors hover:text-text-primary"
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </button>
          </div>

          {form.password && (
            <div className="mt-2">
              <div className="mb-1 flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i <= passwordStrength
                        ? strengthColor
                        : 'bg-border-color'
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-text-muted">
                Password strength: {strengthLabel}
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">
            Confirm password
          </label>

          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={form.confirm}
              onChange={update('confirm')}
              placeholder="Re-enter your password"
              className={`w-full rounded-xl border bg-surface py-3 pl-12 pr-12 text-text-primary placeholder-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                form.confirm && !passwordsMatch
                  ? 'border-error'
                  : 'border-border-color'
              }`}
              autoComplete="new-password"
            />

            {passwordsMatch && (
              <CheckIcon className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-success" />
            )}
          </div>

          {form.confirm && !passwordsMatch && (
            <p className="mt-1 text-sm text-error">
              Passwords don't match
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-3 pt-2">
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border-color text-brand-blue focus:ring-brand-blue"
          />

          <span className="text-sm text-text-secondary">
            I agree to the{' '}
            <Link
              to="/terms"
              className="font-medium text-brand-blue hover:text-brand-blue-hover"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              to="/privacy"
              className="font-medium text-brand-blue hover:text-brand-blue-hover"
            >
              Privacy Policy
            </Link>
          </span>
        </label>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-text-secondary">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-brand-blue hover:text-brand-blue-hover"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
