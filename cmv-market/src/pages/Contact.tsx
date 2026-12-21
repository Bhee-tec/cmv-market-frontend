import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, PhoneIcon, MailIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
export function Contact() {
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
        
        <h1 className="text-4xl font-bold font-heading mb-8">Contact Us</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold font-heading mb-6">
              Get in Touch
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" required />
                <Input label="Last Name" required />
              </div>
              <Input label="Email" type="email" required />
              <Input label="Phone" type="tel" />
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Message
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue min-h-[150px]"
                  placeholder="Your message..."
                  required />
                
              </div>
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-bold font-heading mb-6">
              Contact Information
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPinIcon className="w-6 h-6 text-brand-blue flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p className="text-text-secondary">
                    123 Commerce Street
                    <br />
                    Victoria Island, Lagos
                    <br />
                    Nigeria
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <PhoneIcon className="w-6 h-6 text-brand-blue flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-text-secondary">+234 700 268 6258</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MailIcon className="w-6 h-6 text-brand-blue flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-text-secondary">support@cmvmarket.com</p>
                </div>
              </div>
            </div>

            <div className="mt-8 h-64 bg-bg-secondary rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800"
                alt="Map"
                className="w-full h-full object-cover" />
              
            </div>
          </div>
        </div>
      </motion.div>
    </div>);

}