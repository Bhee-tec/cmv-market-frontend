import { Link } from 'react-router-dom';
import { ShieldCheckIcon } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { Button } from '../components/ui/Button';

export function OTPVerification() {
  return (
    <AuthLayout
      title="Email verification"
      subtitle="CMV Market currently uses email-based authentication without a separate OTP verification step."
      visualHeadline="Your account security matters."
      visualSubtext="We use secure authentication to protect your account."
    >
      <div className="space-y-6 text-center">
        <ShieldCheckIcon className="mx-auto h-16 w-16 text-brand-blue" />

        <p className="text-sm text-text-secondary">
          You can sign in directly after creating your account. If you need
          to reset your password, use the password reset option.
        </p>

        <Link to="/login" className="block">
          <Button size="lg" className="w-full">
            Continue to sign in
          </Button>
        </Link>
      </div>
    </AuthLayout>
  );
}
