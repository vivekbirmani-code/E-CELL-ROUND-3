import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motionVariants } from '../utils/motionVariants';
import { useParallax } from '../hooks/useParallax';
import SectionHeader from './SectionHeader';

const VisionSection = () => {
  const leftImageRef = useParallax(0.2);
  const rightImageRef = useParallax(0.4);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-gradient-to-r from-purple-500/5 to-transparent rounded-full blur-2xl" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-gradient-to-r from-cyan-400/5 to-transparent rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={motionVariants.slideInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <SectionHeader
              title="Driven by Vision"
              subtitle="Defined by Impact"
              align="left"
              gradient={false}
              className="mb-8"
            />

            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.3 }}
              className="space-y-6 text-gray-300"
            >
              <p className="text-base md:text-lg leading-relaxed">
                E-Cell is a group of students promoting entrepreneurial spirit, providing exposure, 
                insights, and awareness about entrepreneurship through newsletters, talks, and events 
                like PitchCafe, Ideathon, the Perfect Escape, and Scaleup.
              </p>
              
              <motion.div
                variants={motionVariants.scaleIn}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-purple-500/20 to-cyan-400/20 rounded-2xl p-6 backdrop-blur-sm border border-purple-500/30"
              >
                <p className="text-lg md:text-xl font-semibold text-white mb-2">
                  We've reached over <span className="text-cyan-400">5,00,000 people</span> and 
                  conducted more than <span className="text-purple-400">500 events</span>.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.5 }}
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-3 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-full transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Images */}
          <motion.div
            variants={motionVariants.slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {/* Left Image */}
            <motion.div
              ref={leftImageRef}
              variants={motionVariants.scaleIn}
              transition={{ delay: 0.2 }}
              className="relative group"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10">
                <img 
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg" 
                  alt="Group photo at E-Cell event"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-semibold rounded-full">
                    Community
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              ref={rightImageRef}
              variants={motionVariants.scaleIn}
              transition={{ delay: 0.4 }}
              className="relative group mt-12"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10">
                <img 
                  src="https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg" 
                  alt="Digital India future labs stage"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                    Innovation
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;