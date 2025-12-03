import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, Lightbulb, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motionVariants } from '../utils/motionVariants';

const ECellEngine = () => {
  const icons = [
    { Icon: Target, delay: 0 },
    { Icon: Users, delay: 0.2 },
    { Icon: Lightbulb, delay: 0.4 },
    { Icon: Rocket, delay: 0.6 },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/10 via-cyan-400/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" />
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
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading"
            >
              <span className="text-white">The </span>
              <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 bg-clip-text text-transparent">
                E-Cell Engine
              </span>
            </motion.h2>

            <motion.p
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 leading-relaxed"
            >
              From pitch cafes to founder's talks, explore the powerhouse initiatives 
              that turn vision into ventures at VIPS-TC.
            </motion.p>

            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <Link to="/initiatives">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Explore Initiatives</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
            {/* Central Globe */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="w-48 h-48 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 flex items-center justify-center relative z-10"
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-40 h-40 rounded-full bg-black flex items-center justify-center text-white font-bold text-xl"
              >
                <div className="text-center">
                  <div>VIPS</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Orbiting Icons */}
            {icons.map(({ Icon, delay }, index) => (
              <motion.div
                key={index}
                className="absolute w-16 h-16 bg-gradient-to-r from-gray-800 to-gray-700 rounded-full flex items-center justify-center border-2 border-purple-500/50"
                style={{
                  top: `${20 + Math.sin((index * Math.PI) / 2) * 120}px`,
                  left: `${20 + Math.cos((index * Math.PI) / 2) * 120}px`,
                }}
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 15 + index * 2, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 3, repeat: Infinity, delay, ease: 'easeInOut' },
                }}
                whileHover={{ scale: 1.2 }}
              >
                <Icon className="w-6 h-6 text-cyan-400" />
              </motion.div>
            ))}

            {/* Connection Lines */}
            {icons.map((_, index) => (
              <motion.div
                key={`line-${index}`}
                className="absolute w-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"
                style={{
                  height: '120px',
                  top: '50%',
                  left: '50%',
                  transformOrigin: 'top center',
                  transform: `rotate(${index * 90}deg)`,
                }}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Pulse Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`pulse-${i}`}
                className="absolute rounded-full border border-cyan-400/20"
                style={{
                  width: `${200 + i * 80}px`,
                  height: `${200 + i * 80}px`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.1, 0.5],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ECellEngine;