import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motionVariants } from '../utils/motionVariants';
import faqsData from '../data/faqs.json';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-gradient-to-r from-purple-500/5 to-cyan-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          variants={motionVariants.fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <HelpCircle className="w-8 h-8 text-cyan-400 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about E-Cell VIPS and how you can get involved.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          variants={motionVariants.staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqsData.faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              variants={motionVariants.fadeInUp}
              className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden"
            >
              {/* Question */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-all duration-300 group"
              >
                <span className="text-lg md:text-xl font-semibold text-white pr-4 group-hover:text-cyan-400 transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openItems.has(index) ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openItems.has(index) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ 
                      duration: 0.3, 
                      ease: 'easeOut',
                      opacity: { delay: openItems.has(index) ? 0.1 : 0 }
                    }}
                    className="overflow-hidden border-t border-white/10"
                  >
                    <div className="px-6 py-6 text-gray-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Glow Effect */}
              {openItems.has(index) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          variants={motionVariants.fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 p-8 bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-2xl backdrop-blur-sm border border-white/10"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-400 mb-6">
            We're here to help! Reach out to us for any additional information.
          </p>
          <motion.a
            href="mailto:ecell@VIPSd.ac.in"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;