import { motion } from 'framer-motion';
import { motionVariants } from '../utils/motionVariants';
import { useParallax } from '../hooks/useParallax';

const EventCard = ({ event, index }) => {
  const parallaxRef = useParallax(0.3);

  return (
    <motion.div
      variants={motionVariants.fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover="hover"
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-white/10 h-80"
    >
      {/* Background Image with Parallax */}
      <div 
        ref={parallaxRef}
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
      >
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-end">
        {/* Tag */}
        <motion.span 
          className="inline-block px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-semibold rounded-full mb-4 self-start"
          whileHover={{ scale: 1.05 }}
        >
          {event.tag}
        </motion.span>

        {/* Title */}
        <motion.h3 
          className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300"
          variants={motionVariants.slideInLeft}
        >
          {event.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-gray-300 text-sm md:text-base leading-relaxed"
          variants={motionVariants.fadeInUp}
          transition={{ delay: 0.1 }}
        >
          {event.description}
        </motion.p>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-purple-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          variants={motionVariants.fadeInUp}
        />
      </div>

      {/* 3D Tilt Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        whileHover={{
          rotateY: 5,
          rotateX: 5,
          z: 50,
        }}
        transition={{ duration: 0.3 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      />
    </motion.div>
  );
};

export default EventCard;