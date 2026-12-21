import React from 'react';
import { motion } from 'framer-motion';
export function Terms() {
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
        }}
        className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl font-bold font-heading mb-8">
          Terms of Service
        </h1>

        <div className="prose prose-lg max-w-none space-y-6 text-text-secondary">
          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using CMV Market, you accept and agree to be
              bound by these Terms of Service. If you do not agree to these
              terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              2. Use of Service
            </h2>
            <p>
              You agree to use our service only for lawful purposes. You must
              not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit harmful or malicious code</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use our service for fraudulent purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              3. Account Registration
            </h2>
            <p>
              To make purchases, you must create an account. You are responsible
              for maintaining the confidentiality of your account credentials
              and for all activities under your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              4. Pricing and Payment
            </h2>
            <p>
              All prices are shown in Nigerian Naira (NGN) and may change
              without notice. We reserve the right to refuse or cancel orders.
              Payment must be received before order processing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              5. Shipping and Delivery
            </h2>
            <p>
              We aim to ship orders within 1-2 business days. Delivery times
              vary by location. Risk of loss passes to you upon delivery to the
              carrier.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              6. Returns and Refunds
            </h2>
            <p>
              Our return policy allows returns within 30 days of purchase for
              most items. Items must be unused and in original packaging.
              Refunds are processed within 5-7 business days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              7. Intellectual Property
            </h2>
            <p>
              All content on CMV Market, including text, graphics, logos, and
              images, is our property or that of our licensors and is protected
              by copyright and trademark laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              8. Limitation of Liability
            </h2>
            <p>
              CMV Market shall not be liable for any indirect, incidental,
              special, or consequential damages arising from your use of our
              service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              9. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these terms at any time. Continued
              use of our service after changes constitutes acceptance of the
              modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              10. Contact Information
            </h2>
            <p>
              For questions about these Terms of Service, contact us at
              legal@cmvmarket.com or +234 700 268 6258.
            </p>
          </section>

          <p className="text-sm text-text-muted mt-8">
            Last updated: January 1, 2026
          </p>
        </div>
      </motion.div>
    </div>);

}