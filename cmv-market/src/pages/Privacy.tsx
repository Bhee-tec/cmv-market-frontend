import React from 'react';
import { motion } from 'framer-motion';
export function Privacy() {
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
        
        <h1 className="text-4xl font-bold font-heading mb-8">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-text-secondary">
          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              1. Information We Collect
            </h2>
            <p>
              We collect information you provide directly to us, such as when
              you create an account, make a purchase, or contact customer
              support. This may include your name, email address, shipping
              address, payment information, and phone number.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              2. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our services and customer experience</li>
              <li>Detect and prevent fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              3. Information Sharing
            </h2>
            <p>
              We do not sell your personal information. We may share your
              information with service providers who help us operate our
              business, such as payment processors and shipping companies. We
              may also share information when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              4. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              5. Your Rights
            </h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
              <li>Object to processing of your information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              6. Cookies
            </h2>
            <p>
              We use cookies and similar technologies to improve your browsing
              experience, analyze site traffic, and personalize content. You can
              control cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">
              7. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy, please contact us
              at privacy@cmvmarket.com or +234 700 268 6258.
            </p>
          </section>

          <p className="text-sm text-text-muted mt-8">
            Last updated: January 1, 2026
          </p>
        </div>
      </motion.div>
    </div>);

}