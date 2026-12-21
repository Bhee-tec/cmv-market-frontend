import React from 'react';
import { motion } from 'framer-motion';
import {
  TruckIcon,
  ShieldCheckIcon,
  HeadphonesIcon,
  AwardIcon } from
'lucide-react';
export function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}>
        
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold font-heading mb-4">
            About CMV Market
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Your trusted marketplace for quality products at unbeatable prices.
            We're committed to delivering excellence in every order.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="relative h-96 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
              alt="About"
              className="w-full h-full object-cover" />
            
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold font-heading mb-4">Our Story</h2>
            <p className="text-text-secondary mb-4">
              Founded in 2020, CMV Market has grown to become one of the most
              trusted online marketplaces, serving millions of customers
              worldwide.
            </p>
            <p className="text-text-secondary">
              We believe in making quality products accessible to everyone, with
              a focus on customer satisfaction, fast shipping, and exceptional
              service.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
          {
            icon: TruckIcon,
            title: 'Fast Shipping',
            desc: 'Free delivery on eligible orders from ₦50,000'
          },
          {
            icon: ShieldCheckIcon,
            title: 'Secure Payment',
            desc: '100% protected transactions'
          },
          {
            icon: HeadphonesIcon,
            title: '24/7 Support',
            desc: 'Always here to help you'
          },
          {
            icon: AwardIcon,
            title: 'Quality Guarantee',
            desc: 'Premium products only'
          }].
          map((item, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.1
            }}
            className="bg-surface rounded-2xl border border-border-subtle p-6 text-center">
            
              <item.icon className="w-12 h-12 text-brand-blue mx-auto mb-4" />
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-text-muted">{item.desc}</p>
            </motion.div>
          )}
        </div>

        <div className="bg-gradient-to-r from-brand-blue to-brand-blue-dark rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-heading mb-4">
            Join Our Community
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Over 5 million happy customers worldwide
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold font-heading mb-2">5M+</div>
              <div className="text-white/80">Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-heading mb-2">10K+</div>
              <div className="text-white/80">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-heading mb-2">50+</div>
              <div className="text-white/80">Countries</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>);

}