import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  EyeIcon,
  EyeOffIcon,
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
  CheckIcon } from
'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { SocialButtons } from '../components/auth/SocialButtons';
import { Button } from '../components/ui/Button';
export function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: ''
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
  'bg-success'][
  passwordStrength];
  const passwordsMatch =
  form.password && form.confirm && form.password === form.confirm;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terms) {
      toast.error('Please accept the terms to continue');
      return;
    }
    if (!passwordsMatch) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Account created — verify your email to continue');
      navigate('/otp-verification');
    }, 800);
  };
  const update =
  (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
  setForm({
    ...form,
    [key]: e.target.value
  });
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join CMV Market in seconds and unlock exclusive deals, faster checkout, and free shipping."
      visualHeadline="Start shopping smarter today."
      visualSubtext="Get personalized recommendations, exclusive member pricing, and lightning-fast checkout.">
      
      <SocialButtons action="Sign up" />

      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 h-px bg-border-color" />
        <span className="text-sm text-text-muted">or sign up with email</span>
        <div className="flex-1 h-px bg-border-color" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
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
              autoComplete="name" />
            
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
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
              autoComplete="email" />
            
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Phone number
          </label>
          <div className="relative">
            <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="tel"
              required
              value={form.phone}
              onChange={update('phone')}
              placeholder="+234 801 234 5678"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              autoComplete="tel" />
            
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Password
          </label>
          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={form.password}
              onChange={update('password')}
              placeholder="Create a strong password"
              className="w-full pl-12 pr-12 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              autoComplete="new-password" />
            
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-text-primary transition-colors"
              aria-label="Toggle password visibility">
              
              {showPassword ?
              <EyeOffIcon className="w-5 h-5" /> :

              <EyeIcon className="w-5 h-5" />
              }
            </button>
          </div>
          {form.password &&
          <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4].map((i) =>
              <div
                key={i}
                className={`flex-1 h-1 rounded-full transition-colors ${i <= passwordStrength ? strengthColor : 'bg-border-color'}`} />

              )}
              </div>
              <p className="text-xs text-text-muted">
                Password strength: {strengthLabel}
              </p>
            </div>
          }
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Confirm password
          </label>
          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={form.confirm}
              onChange={update('confirm')}
              placeholder="Re-enter your password"
              className={`w-full pl-12 pr-12 py-3 rounded-xl border bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all ${form.confirm && !passwordsMatch ? 'border-error' : 'border-border-color'}`}
              autoComplete="new-password" />
            
            {passwordsMatch &&
            <CheckIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-success" />
            }
          </div>
          {form.confirm && !passwordsMatch &&
          <p className="mt-1 text-sm text-error">Passwords don't match</p>
          }
        </div>

        <label className="flex items-start gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded border-border-color text-brand-blue focus:ring-brand-blue" />
          
          <span className="text-sm text-text-secondary">
            I agree to the{' '}
            <Link
              to="/terms"
              className="text-brand-blue hover:text-brand-blue-hover font-medium">
              
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              to="/privacy"
              className="text-brand-blue hover:text-brand-blue-hover font-medium">
              
              Privacy Policy
            </Link>
          </span>
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="text-center text-text-secondary mt-6">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-brand-blue hover:text-brand-blue-hover font-semibold">
          
          Sign in
        </Link>
      </p>
    </AuthLayout>);

}