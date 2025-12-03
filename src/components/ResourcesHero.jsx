import { motion } from 'framer-motion';
import { ArrowRight, Rocket } from 'lucide-react';
import { motionVariants } from '../utils/motionVariants';

const ResourcesHero = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-400/10 to-purple-500/10 rounded-full blur-3xl" />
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
            {/* Title */}
            <motion.h1
              variants={motionVariants.fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading"
            >
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                Resources
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl"
            >
              Discover a curated collection of resources that reflect the vibrant spirit of 
              entrepreneurship at VIPS . Whether you're a curious first-year, a budding 
              founder, or an alumni changemaker, there's something here for everyone.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
              >
                <span>Explore Resources</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            variants={motionVariants.slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="relative">
              {/* Main Rocket */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
                className="relative z-10"
              >
                {/* Rocket Body */}
                <div className="w-32 h-48 bg-gradient-to-b from-gray-700 to-gray-800 rounded-t-full rounded-b-lg relative">
                  {/* Rocket Top */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-24 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                  
                  {/* Windows */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-cyan-400 rounded-full opacity-80" />
                  <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-400 rounded-full opacity-60" />
                  
                  {/* Side Fins */}
                  <div className="absolute bottom-4 -left-2 w-8 h-12 bg-gradient-to-r from-gray-600 to-gray-700 transform -rotate-12 rounded" />
                  <div className="absolute bottom-4 -right-2 w-8 h-12 bg-gradient-to-l from-gray-600 to-gray-700 transform rotate-12 rounded" />
                </div>

                {/* Rocket Fire/Exhaust */}
                <motion.div
                  animate={{ 
                    scaleY: [1, 1.3, 0.8, 1.2, 1],
                    opacity: [0.8, 1, 0.6, 1, 0.8]
                  }}
                  transition={{ 
                    duration: 0.8, 
                    repeat: Infinity, 
                    ease: 'easeInOut' 
                  }}
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                >
                  <div className="w-16 h-20 bg-gradient-to-b from-orange-500 via-red-500 to-yellow-500 rounded-b-full opacity-90" />
                  <div className="absolute inset-0 w-8 h-16 bg-gradient-to-b from-yellow-400 to-orange-400 left-1/2 transform -translate-x-1/2 rounded-b-full" />
                </motion.div>
              </motion.div>

              {/* Keyboard/Launch Platform */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-72 h-24 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg border-2 border-gray-600 perspective-1000"
                style={{ transform: 'rotateX(45deg) translateX(-50%)' }}
              >
                {/* Keyboard Keys */}
                <div className="absolute inset-2 grid grid-cols-12 gap-1">
                  {[...Array(36)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="bg-gray-700 rounded-sm"
                      animate={{ 
                        backgroundColor: Math.random() > 0.9 ? '#8B5CF6' : '#374151',
                      }}
                      transition={{ 
                        duration: 0.1,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        delay: Math.random() * 2
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Floating Particles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                  style={{
                    top: `${20 + i * 10}%`,
                    left: `${15 + i * 8}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    x: [0, Math.sin(i) * 20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 4 + i * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.2,
                  }}
                />
              ))}

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-400/20 rounded-full blur-3xl scale-150 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesHero;