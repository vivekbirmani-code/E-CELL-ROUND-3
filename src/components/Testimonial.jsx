import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { motionVariants } from '../utils/motionVariants';

const Testimonial = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "E-Cell helped me go from pitch to product. The support, sessions, and peer network are unmatched.",
      author: "Ishita Sharma",
      role: "Founder of StartupX",
      image: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
    },
    {
      quote: "Being part of E-Cell shaped my journey as a tech entrepreneur. It's more than just a club—it's a movement.",
      author: "Raghav Singh",
      role: "testimonials, VIPSD",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
    },
    {
      quote: "The mentorship and networking opportunities at E-Cell are incredible. It's where ideas truly come to life.",
      author: "Priya Patel",
      role: "Co-founder of TechVenture",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={motionVariants.scaleIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left - Testimonial */}
          <div className="relative">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-purple-500 mb-6" />

              {/* Testimonial Text */}
              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-white leading-relaxed mb-8 italic"
              >
                "{testimonials[currentTestimonial].quote}"
              </motion.blockquote>

              {/* Author */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-4"
              >
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-purple-500/50"
                />
                <div>
                  <div className="text-white font-semibold text-lg">
                    {testimonials[currentTestimonial].author}
                  </div>
                  <div className="text-gray-400">
                    {testimonials[currentTestimonial].role}
                  </div>
                </div>
              </motion.div>

              {/* Navigation Arrows */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/40 rounded-full flex items-center justify-center transition-all duration-300 group"
                >
                  <ChevronLeft className="w-5 h-5 text-purple-400 group-hover:-translate-x-1 transition-transform" />
                </button>

                {/* Dots Indicator */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonial 
                          ? 'bg-purple-500 w-6' 
                          : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/40 rounded-full flex items-center justify-center transition-all duration-300 group"
                >
                  <ChevronRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl pointer-events-none" />
            </motion.div>
          </div>

          {/* Right - Illustration */}
          <motion.div
            variants={motionVariants.slideInRight}
            className="flex items-center justify-center"
          >
            <div className="relative">
              {/* Main Wallet */}
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
                className="w-64 h-40 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border-2 border-purple-500/50 relative overflow-hidden"
              >
                {/* Wallet Details */}
                <div className="absolute inset-0 p-6">
                  <div className="text-white font-bold text-xl mb-2">Success</div>
                  <div className="text-purple-400 text-sm">Entrepreneur's Journey</div>
                </div>

                {/* Currency/Coins */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
                    style={{
                      top: `${20 + (i % 3) * 20}%`,
                      right: `${10 + Math.floor(i / 3) * 15}%`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 180, 360],
                      scale: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 3 + i * 0.2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="w-full h-full flex items-center justify-center text-gray-800 font-bold text-xs">
                      ₹
                    </div>
                  </motion.div>
                ))}

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent rounded-2xl animate-pulse" />
              </motion.div>

              {/* Floating Elements */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                  style={{
                    top: `${-10 + i * 30}%`,
                    left: `${-20 + i * 25}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.4,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;