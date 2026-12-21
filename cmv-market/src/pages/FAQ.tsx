import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
  {
    question: 'How do I track my order?',
    answer:
    'You can track your order by logging into your account and visiting the Orders section. You will also receive tracking information via email once your order ships.'
  },
  {
    question: 'What is your return policy?',
    answer:
    'We offer a 30-day return policy for most items. Products must be unused and in original packaging. Some items may have different return policies - please check the product page for details.'
  },
  {
    question: 'Do you offer international shipping?',
    answer:
    'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location. You can see the exact shipping cost at checkout.'
  },
  {
    question: 'How can I contact customer support?',
    answer:
    'You can reach our support team on +234 700 268 6258, email support@cmvmarket.com, or use live chat during support hours.'
  },
  {
    question: 'What payment methods do you accept?',
    answer:
    'We accept Visa, Mastercard and Verve cards, bank transfer, USSD and supported Nigerian payment providers.'
  },
  {
    question: 'How long does shipping take?',
    answer:
    'Standard shipping typically takes 3-5 business days. Express shipping options are available at checkout for faster delivery.'
  },
  {
    question: 'Can I cancel or modify my order?',
    answer:
    'Orders can be cancelled or modified within 1 hour of placement. After that, please contact customer support for assistance.'
  },
  {
    question: 'Do you offer gift wrapping?',
    answer:
    'Yes, gift wrapping is available for most products. You can select this option during checkout for a small additional fee.'
  }];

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
          <h1 className="text-4xl font-bold font-heading mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-text-secondary">
            Find answers to common questions
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) =>
          <div
            key={index}
            className="bg-surface rounded-2xl border border-border-subtle overflow-hidden">
            
              <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-surface-2 transition-colors">
              
                <span className="font-semibold text-lg">{faq.question}</span>
                <ChevronDownIcon
                className={`w-5 h-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              
              </button>
              <AnimatePresence>
                {openIndex === index &&
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: 0.2
                }}>
                
                    <div className="px-6 pb-6 text-text-secondary">
                      {faq.answer}
                    </div>
                  </motion.div>
              }
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.div>
    </div>);

}