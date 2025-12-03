import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motionVariants } from '../utils/motionVariants';

const TeamSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl" />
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
            <motion.h2
              variants={motionVariants.fadeInUp}
              className="text-4xl md:text-5xl font-bold font-heading"
            >
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                Meet Our Team
              </span>
            </motion.h2>

            <motion.p
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-lg"
            >
              Discover the passionate minds behind E-Cell VIPS 's dreamers, builders, leaders. 
              They're not just running a club; they're shaping an ecosystem.
            </motion.p>

            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <Link to="/team">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-3 border-2 border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white font-semibold rounded-full transition-all duration-300 flex items-center space-x-2"
                >
                  <span>View Team</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            variants={motionVariants.slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="relative flex items-center justify-center"
          >
            {/* Main Illustration Container */}
            <div className="relative w-80 h-80">
              {/* Background Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-800/50 to-gray-700/50 border-2 border-pink-500/30"
              />

              {/* Character Illustration */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* Hoodie to Suit Transformation */}
                <div className="relative w-48 h-60">
                  {/* Base Figure */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-40 bg-gradient-to-t from-gray-600 to-gray-500 rounded-t-3xl" />
                  
                  {/* Head */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full" />
                  
                  {/* Hair */}
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-18 h-10 bg-gradient-to-b from-amber-800 to-amber-700 rounded-t-full" />
                  
                  {/* Suit Jacket */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-28 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-2xl"
                  />
                  
                  {/* Tie */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-3 h-16 bg-gradient-to-b from-red-600 to-red-700"
                  />
                  
                  {/* Upward Arrow */}
                  <motion.div
                    animate={{ 
                      y: [0, -15, 0],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: 'easeInOut' 
                    }}
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                  >
                    <ArrowRight className="w-8 h-8 text-cyan-400 rotate-[-90deg]" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                  style={{
                    top: `${20 + i * 10}%`,
                    left: `${15 + i * 12}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3 + i * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.2,
                  }}
                />
              ))}

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-xl animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;