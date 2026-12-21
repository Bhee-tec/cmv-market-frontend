import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon } from 'lucide-react';
interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  visualImage?: string;
  visualHeadline?: string;
  visualSubtext?: string;
}
export function AuthLayout({
  children,
  title,
  subtitle,
  visualImage = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200',
  visualHeadline = 'Everything You Need, Delivered Smarter.',
  visualSubtext = 'Join millions of shoppers discovering quality products at unbeatable prices.'
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex bg-bg-primary">
      {/* Visual side - desktop only */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-dark to-brand-blue">
          <img
            src={visualImage}
            alt="CMV Market"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
          
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold font-heading">CMV Market</h1>
            </div>
          </Link>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6
            }}>
            
            <h2 className="text-5xl font-bold font-heading mb-4 leading-tight">
              {visualHeadline}
            </h2>
            <p className="text-xl text-white/90">{visualSubtext}</p>
          </motion.div>

          <div className="flex items-center gap-8 text-sm text-white/80">
            <div>
              <div className="text-2xl font-bold font-heading">5M+</div>
              <div>Customers</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <div className="text-2xl font-bold font-heading">10K+</div>
              <div>Products</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <div className="text-2xl font-bold font-heading">50+</div>
              <div>Countries</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 lg:p-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-text-muted hover:text-brand-blue transition-colors">
            
            <ArrowLeftIcon className="w-4 h-4" />
            Back to store
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.4
            }}
            className="w-full max-w-md">
            
            <div className="lg:hidden flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <h1 className="text-xl font-bold font-heading">CMV Market</h1>
            </div>

            <h2 className="text-4xl font-bold font-heading mb-3">{title}</h2>
            <p className="text-text-secondary mb-8">{subtitle}</p>

            {children}
          </motion.div>
        </div>
      </div>
    </div>);

}