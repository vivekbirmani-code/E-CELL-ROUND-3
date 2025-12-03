import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { fadeInUp, staggerChildren } from '../utils/motionVariants';

const TeamTeaser = () => {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          className="glass-card p-8 md:p-12 lg:p-16 rounded-2xl"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              >
                <span className="gradient-text">Meet Our </span>
                <span className="text-accent-pink">Team</span>
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-gray-300 text-lg leading-relaxed mb-8"
              >
                Discover the passionate minds behind E-Cell VIPS 's dreamers, builders, leaders. 
                They're not just running a club; they're shaping an ecosystem.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <motion.button
                  className="btn-outline inline-flex items-center gap-2 group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Team
                  <ArrowRight 
                    size={20} 
                    className="group-hover:translate-x-1 transition-transform duration-300" 
                  />
                </motion.button>
              </motion.div>
            </div>

            {/* Illustration */}
            <motion.div
              variants={fadeInUp}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Business person illustration */}
                <div className="w-48 h-64 md:w-56 md:h-72 bg-gradient-to-br from-secondary-500/20 to-primary-500/20 rounded-2xl flex items-center justify-center glass-card">
                  {/* Simple person icon representation */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div className="w-24 h-32 bg-gradient-to-b from-gray-400 to-gray-600 rounded-lg mx-auto" />
                  </div>
                  
                  {/* Arrow pointing up */}
                  <div className="absolute -top-4 -right-4">
                    <motion.div
                      className="w-12 h-12 bg-accent-pink rounded-full flex items-center justify-center shadow-lg"
                      animate={{ 
                        y: [-5, 5, -5],
                        rotate: [0, 5, -5, 0] 
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                    >
                      <TrendingUp className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  className="absolute -top-8 left-4 w-8 h-8 bg-primary-500/30 rounded-full blur-sm"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute -bottom-4 -left-6 w-6 h-6 bg-secondary-500/40 rounded-full blur-sm"
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamTeaser;