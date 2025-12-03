import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { motionVariants } from '../utils/motionVariants';
import ParallaxBackground from './ParallaxBackground';

const Hero = () => {
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = 'Entrepreneurship Cell of VIPS-TC';
  const typewriterRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    let index = 0;
    let isTyping = true;
    let cursorVisible = true;

    const typeTimer = setInterval(() => {
      if (isTyping && index < fullText.length) {
        setTypewriterText(fullText.substring(0, index + 1));
        index++;
      } else if (index >= fullText.length) {
        isTyping = false;
        clearInterval(typeTimer);
        
        // Hide cursor after 1.5 seconds
        setTimeout(() => {
          if (cursorRef.current) {
            cursorRef.current.style.opacity = '0';
          }
        }, 1500);
      }
    }, 100);

    // Cursor blinking animation
    const cursorTimer = setInterval(() => {
      if (cursorRef.current && isTyping) {
        cursorRef.current.style.opacity = cursorVisible ? '0' : '1';
        cursorVisible = !cursorVisible;
      }
    }, 500);

    return () => {
      clearInterval(typeTimer);
      clearInterval(cursorTimer);
    };
  }, []);

  return (
    <ParallaxBackground className="min-h-screen bg-gradient-to-br from-[#0B0F17] via-[#1a1a2e] to-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            variants={motionVariants.slideInLeft}
            initial="initial"
            animate="animate"
            className="space-y-8"
          >
            {/* Top Label */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block"
            >
              <span className="text-sm font-medium text-cyan-400 tracking-wider uppercase">
                {typewriterText}
                <span ref={cursorRef} className="inline-block w-0.5 h-4 bg-cyan-400 ml-1 opacity-100"></span>
              </span>
            </motion.div>

            {/* Main Headlines */}
            <div className="space-y-4">
              <motion.h1
                variants={motionVariants.fadeInUp}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight"
              >
                <span className="text-white">Welcome to</span>
              </motion.h1>
              
              <motion.h1
                variants={motionVariants.fadeInUp}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.6 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight"
              >
                <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-size-200 animate-gradient-shift">
                  E-Cell VIPS-TC
                </span>
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
              variants={motionVariants.fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 font-medium italic"
            >
              Where students don't just dream, they build.
            </motion.p>

            {/* Description */}
            <motion.p
              variants={motionVariants.fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 1.0 }}
              className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl"
            >
              We're the driving force behind VIPS-TC's startup spirit, crafting ideas, launching ventures, and shaping tomorrow's leaders. Whether you're a founder, a learner, or just curious, this is where your entrepreneurial journey begins.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              variants={motionVariants.fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 1.2 }}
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

          {/* Right Content - Logo */}
          <motion.div
            variants={motionVariants.slideInRight}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Main Logo Circle */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                }}
                className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 flex items-center justify-center relative"
              >
                {/* Inner Circle */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  className="w-72 h-72 md:w-88 md:h-88 rounded-full bg-black flex items-center justify-center relative"
                >
                  {/* Logo */}
                  <div className="text-center">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full flex items-center justify-center"
                    >
                      <Lightbulb className="w-12 h-12 text-white" />
                    </motion.div>
                    <div className="text-white font-bold text-2xl">VIPS-TC</div>
                    <div className="text-cyan-400 font-semibold text-xl">E-CELL</div>
                  </div>

                  {/* Orbiting Text */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full"
                  >
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 tracking-widest">
                      • INNOVATE •
                    </div>
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 tracking-widest">
                      • CREATE •
                    </div>
                    <div className="absolute top-1/2 left-4 transform -translate-y-1/2 -rotate-90 text-xs text-gray-400 tracking-widest">
                      • BUILD •
                    </div>
                    <div className="absolute top-1/2 right-4 transform -translate-y-1/2 rotate-90 text-xs text-gray-400 tracking-widest">
                      • SCALE •
                    </div>
                  </motion.div>
                </motion.div>

                {/* Outer Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 blur-xl opacity-30 animate-pulse"></div>
              </motion.div>

              {/* Floating Particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                  style={{
                    top: `${20 + i * 10}%`,
                    left: `${10 + i * 15}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </ParallaxBackground>
  );
};

export default Hero;