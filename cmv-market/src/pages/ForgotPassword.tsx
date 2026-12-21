import React, { useState, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
  ArrowRightIcon } from
'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Button } from '../components/ui/Button';
type Step = 'email' | 'reset' | 'success';
export function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Verification code sent to your email');
      navigate('/otp-verification', {
        state: {
          from: 'forgot-password',
          email
        }
      });
    }, 800);
  };
  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 800);
  };
  return (
    <AuthLayout
      title={step === 'success' ? 'Password updated' : 'Forgot password?'}
      subtitle={
      step === 'email' ?
      "No problem. Enter your email and we'll send you a verification code to reset your password." :
      step === 'reset' ?
      'Choose a new password for your account. Make it strong and memorable.' :
      'Your password has been successfully updated. You can now sign in with your new password.'
      }
      visualHeadline="Account security, simplified."
      visualSubtext="We use industry-leading encryption to keep your account safe at every step.">
      
      <AnimatePresence mode="wait">
        {step === 'email' &&
        <motion.form
          key="email"
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          exit={{
            opacity: 0,
            x: -20
          }}
          onSubmit={handleEmailSubmit}
          className="space-y-5">
          
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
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
                autoComplete="email" />
              
              </div>
            </div>

            <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={loading}>
            
              {loading ? 'Sending…' : 'Send verification code'}
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-center text-text-secondary">
              Remember your password?{' '}
              <Link
              to="/login"
              className="text-brand-blue hover:text-brand-blue-hover font-semibold">
              
                Back to sign in
              </Link>
            </p>
          </motion.form>
        }

        {step === 'reset' &&
        <motion.form
          key="reset"
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          exit={{
            opacity: 0,
            x: -20
          }}
          onSubmit={handleResetSubmit}
          className="space-y-5">
          
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                New password
              </label>
              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a new password"
                className="w-full pl-12 pr-12 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                autoComplete="new-password" />
              
                <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-text-primary"
                aria-label="Toggle password visibility">
                
                  {showPassword ?
                <EyeOffIcon className="w-5 h-5" /> :

                <EyeIcon className="w-5 h-5" />
                }
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Confirm new password
              </label>
              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
                <input
                type={showPassword ? 'text' : 'password'}
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your new password"
                className="h-11 w-full rounded-lg border border-border-color bg-surface pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                autoComplete="new-password" />
              
              </div>
            </div>

            <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={loading}>
            
              {loading ? 'Updating…' : 'Update password'}
            </Button>
          </motion.form>
        }

        {step === 'success' &&
        <motion.div
          key="success"
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="text-center">
          
            <motion.div
            initial={{
              scale: 0
            }}
            animate={{
              scale: 1
            }}
            transition={{
              delay: 0.1,
              type: 'spring',
              stiffness: 200
            }}
            className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
            
              <CheckCircleIcon className="w-12 h-12 text-white" />
            </motion.div>
            <Link to="/login">
              <Button size="lg" className="w-full">
                Continue to sign in
              </Button>
            </Link>
          </motion.div>
        }
      </AnimatePresence>

      {/* Hidden helper to allow jumping to reset step from OTP page if needed */}
      <button
        type="button"
        onClick={() => setStep('reset')}
        className="hidden"
        aria-hidden="true" />
      
    </AuthLayout>);

}