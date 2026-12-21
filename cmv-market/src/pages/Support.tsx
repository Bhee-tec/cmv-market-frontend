import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircleIcon, PhoneIcon, MailIcon, ClockIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
export function Support() {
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
        
        <h1 className="text-4xl font-bold font-heading mb-8">
          Customer Support
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface rounded-2xl border border-border-subtle p-6 text-center">
            <PhoneIcon className="w-12 h-12 text-brand-blue mx-auto mb-4" />
            <h3 className="font-bold mb-2">Call Us</h3>
            <p className="text-text-muted mb-4">+234 700 268 6258</p>
            <Button variant="ghost">Call Now</Button>
          </div>
          <div className="bg-surface rounded-2xl border border-border-subtle p-6 text-center">
            <MessageCircleIcon className="w-12 h-12 text-brand-blue mx-auto mb-4" />
            <h3 className="font-bold mb-2">Live Chat</h3>
            <p className="text-text-muted mb-4">Chat with our team</p>
            <Button variant="ghost">Start Chat</Button>
          </div>
          <div className="bg-surface rounded-2xl border border-border-subtle p-6 text-center">
            <MailIcon className="w-12 h-12 text-brand-blue mx-auto mb-4" />
            <h3 className="font-bold mb-2">Email Us</h3>
            <p className="text-text-muted mb-4">support@cmvmarket.com</p>
            <Button variant="ghost">Send Email</Button>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border-subtle p-8 mb-12">
          <h2 className="text-2xl font-bold font-heading mb-6">
            Submit a Request
          </h2>
          <form className="space-y-6">
            <Input label="Name" required />
            <Input label="Email" type="email" required />
            <Input label="Order Number (optional)" />
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Message
              </label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-border-color bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue min-h-[150px]"
                placeholder="How can we help you?"
                required />
              
            </div>
            <Button type="submit" size="lg">
              Submit Request
            </Button>
          </form>
        </div>

        <div className="bg-surface-2 rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-4">
            <ClockIcon className="w-8 h-8 text-brand-blue" />
            <h3 className="text-xl font-bold font-heading">Support Hours</h3>
          </div>
          <div className="space-y-2 text-text-secondary">
            <p>Monday - Friday: 9:00 AM - 9:00 PM EST</p>
            <p>Saturday: 10:00 AM - 6:00 PM EST</p>
            <p>Sunday: 12:00 PM - 5:00 PM EST</p>
          </div>
        </div>
      </motion.div>
    </div>);

}