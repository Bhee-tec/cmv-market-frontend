import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheckIcon, RotateCwIcon } from 'lucide-react';
import { toast } from 'sonner';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Button } from '../components/ui/Button';
export function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromForgot = location.state?.from === 'forgot-password';
  const email = location.state?.email || 'your email';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(45);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);
  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const next = [...code];
    next[index] = value;
    setCode(next);
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (
  index: number,
  e: React.KeyboardEvent<HTMLInputElement>) =>
  {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.
    getData('text').
    replace(/\D/g, '').
    slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setCode(next);
    const focusIndex = Math.min(pasted.length, 5);
    inputsRef.current[focusIndex]?.focus();
  };
  const handleResend = () => {
    setCountdown(45);
    setCode(['', '', '', '', '', '']);
    inputsRef.current[0]?.focus();
    toast.success('A new code has been sent');
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      toast.error('Please enter all 6 digits');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Verified successfully');
      if (fromForgot) {
        navigate('/forgot-password', {
          state: {
            step: 'reset'
          }
        });
      } else {
        navigate('/account');
      }
    }, 800);
  };
  const isComplete = code.every((d) => d !== '');
  return (
    <AuthLayout
      title="Verify your identity"
      subtitle={`We sent a 6-digit verification code to ${email}. Enter it below to ${fromForgot ? 'reset your password' : 'verify your account'}.`}
      visualHeadline="One last step to secure your account."
      visualSubtext="Two-factor verification keeps your CMV Market account safe from unauthorized access.">
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Verification code
          </label>
          <div className="flex gap-2 sm:gap-3 justify-between">
            {code.map((digit, index) =>
            <motion.input
              key={index}
              ref={(el) => inputsRef.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              whileFocus={{
                scale: 1.05
              }}
              className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold font-heading rounded-xl border-2 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${digit ? 'border-brand-blue' : 'border-border-color'}`}
              aria-label={`Digit ${index + 1}`} />

            )}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading || !isComplete}>
          
          {loading ? 'Verifying…' : 'Verify code'}
        </Button>

        <div className="flex items-center justify-center gap-2 text-sm">
          <span className="text-text-muted">Didn't receive a code?</span>
          {countdown > 0 ?
          <span className="text-text-muted">Resend in {countdown}s</span> :

          <button
            type="button"
            onClick={handleResend}
            className="inline-flex items-center gap-1 text-brand-blue hover:text-brand-blue-hover font-semibold">
            
              <RotateCwIcon className="w-4 h-4" />
              Resend code
            </button>
          }
        </div>

        <div className="flex items-center gap-3 p-4 bg-surface-2 rounded-xl">
          <ShieldCheckIcon className="w-5 h-5 text-brand-blue flex-shrink-0" />
          <p className="text-sm text-text-secondary">
            Never share your verification code with anyone. CMV Market will
            never ask for it.
          </p>
        </div>

        <p className="text-center text-text-secondary">
          Need help?{' '}
          <Link
            to="/support"
            className="text-brand-blue hover:text-brand-blue-hover font-semibold">
            
            Contact support
          </Link>
        </p>
      </form>
    </AuthLayout>);

}