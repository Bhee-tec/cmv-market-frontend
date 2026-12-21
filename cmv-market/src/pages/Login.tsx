import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon, MailIcon, LockIcon } from 'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { SocialButtons } from '../components/auth/SocialButtons';
import { Button } from '../components/ui/Button';
export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Welcome back!');
      navigate('/account');
    }, 800);
  };
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your CMV Market account to continue shopping."
      visualHeadline="Welcome back to CMV Market."
      visualSubtext="Pick up where you left off — your cart, wishlist, and orders are waiting.">
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-text-primary mb-2">
            
            Email or phone
          </label>
          <div className="relative">
            <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              id="email"
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              autoComplete="email" />
            
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-text-primary">
              
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-sm text-brand-blue hover:text-brand-blue-hover font-medium">
              
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              autoComplete="current-password" />
            
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-text-primary transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}>
              
              {showPassword ?
              <EyeOffIcon className="w-5 h-5" /> :

              <EyeIcon className="w-5 h-5" />
              }
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="w-4 h-4 rounded border-border-color text-brand-blue focus:ring-brand-blue" />
          
          <span className="text-sm text-text-secondary">
            Keep me signed in for 30 days
          </span>
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 h-px bg-border-color" />
        <span className="text-sm text-text-muted">or continue with</span>
        <div className="flex-1 h-px bg-border-color" />
      </div>

      <SocialButtons action="Sign in" />

      <p className="text-center text-text-secondary mt-8">
        New to CMV Market?{' '}
        <Link
          to="/signup"
          className="text-brand-blue hover:text-brand-blue-hover font-semibold">
          
          Create an account
        </Link>
      </p>
    </AuthLayout>);

}