
import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Button } from '../components/ui/Button';
import { sdk } from '../lib/medusa';

type Step = 'email' | 'reset' | 'success';

export function ForgotPassword() {
  const [searchParams] = useSearchParams();

  const token = searchParams.get('token');
  const resetEmail = searchParams.get('email');

  const [step, setStep] = useState<Step>(token && resetEmail ? 'reset' : 'email');
  const [email, setEmail] = useState(resetEmail ?? '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await sdk.auth.resetPassword('customer', 'emailpass', {
        identifier: email.trim().toLowerCase(),
      });

      toast.success(
        'If an account exists with that email, password reset instructions will be sent.'
      );
    } catch {
      toast.error('Unable to process your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token || !resetEmail) {
      toast.error('Invalid or missing password reset link.');
      return;
    }

    if (password.length < 8) {
      toast.error('Your password must be at least 8 characters.');
      return;
    }

    if (password !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      sdk.client.setToken(token);

await sdk.auth.updateProvider(
  'customer',
  'emailpass',
  {
    email: resetEmail,
    password,
  },
  token
);

      setStep('success');
      toast.success('Your password has been updated.');
    } catch (error) {
      sdk.client.clearToken();

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to reset your password. Your reset link may have expired.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={step === 'success' ? 'Password updated' : 'Forgot password?'}
      subtitle={
        step === 'email'
          ? "No problem. Enter your email and we'll send you instructions to reset your password."
          : step === 'reset'
            ? 'Choose a new password for your account. Make it strong and memorable.'
            : 'Your password has been successfully updated. You can now sign in with your new password.'
      }
      visualHeadline="Account security, simplified."
      visualSubtext="We use industry-leading encryption to keep your account safe at every step."
    >
      <AnimatePresence mode="wait">
        {step === 'email' && (
          <motion.form
            key="email"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={handleEmailSubmit}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-text-primary">
                Email address
              </label>

              <div className="relative">
                <MailIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-border-color bg-surface pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  autoComplete="email"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send reset instructions'}
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Button>

            <p className="text-center text-text-secondary">
              Remember your password?{' '}
              <Link
                to="/login"
                className="font-semibold text-brand-blue hover:text-brand-blue-hover"
              >
                Back to sign in
              </Link>
            </p>
          </motion.form>
        )}

        {step === 'reset' && (
          <motion.form
            key="reset"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={handleResetSubmit}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-text-primary">
                New password
              </label>

              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a new password"
                  className="w-full rounded-xl border border-border-color bg-surface py-3 pl-12 pr-12 text-text-primary placeholder:text-text-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-text-primary"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-text-primary">
                Confirm new password
              </label>

              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter your new password"
                  className="h-11 w-full rounded-lg border border-border-color bg-surface pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  autoComplete="new-password"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update password'}
            </Button>
          </motion.form>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success"
            >
              <CheckCircleIcon className="h-12 w-12 text-white" />
            </motion.div>

            <Link to="/login">
              <Button size="lg" className="w-full">
                Continue to sign in
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
