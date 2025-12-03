import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { motionVariants } from '../utils/motionVariants';

const QuoteBanner = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={motionVariants.scaleIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Quote */}
          <motion.blockquote
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent bg-size-200 animate-gradient-shift">
              "Where students don't just dream,{' '}
              <span className="italic">they build</span>."
            </span>
          </motion.blockquote>

          {/* Attribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center space-x-3 text-gray-300 text-lg md:text-xl"
          >
            <span>— E-Cell VIPS </span>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="w-5 h-5 text-pink-500 fill-current" />
            </motion.div>
          </motion.div>

          {/* Glass Panel Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 -m-8 pointer-events-none"
            style={{ 
              background: 'radial-gradient(circle at center, rgba(138, 43, 226, 0.1) 0%, transparent 70%)'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteBanner;