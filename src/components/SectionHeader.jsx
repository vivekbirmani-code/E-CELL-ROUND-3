import { motion } from 'framer-motion';
import { motionVariants } from '../utils/motionVariants';

const SectionHeader = ({ 
  title, 
  subtitle, 
  description, 
  gradient = true,
  align = 'center',
  className = ''
}) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <motion.div
      variants={motionVariants.fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className={`max-w-4xl ${align === 'center' ? 'mx-auto' : ''} ${className}`}
    >
      {subtitle && (
        <motion.p
          variants={motionVariants.fadeInUp}
          transition={{ delay: 0.1 }}
          className={`text-sm md:text-base font-medium text-cyan-400 mb-4 tracking-wider uppercase ${alignmentClasses[align]}`}
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.h2
        variants={motionVariants.fadeInUp}
        transition={{ delay: 0.2 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6 ${alignmentClasses[align]}`}
      >
        {gradient ? (
          <span className="bg-gradient-to-r from-white via-gray-100 to-cyan-400 bg-clip-text text-transparent">
            {title}
          </span>
        ) : (
          <span className="text-white">{title}</span>
        )}
      </motion.h2>

      {description && (
        <motion.p
          variants={motionVariants.fadeInUp}
          transition={{ delay: 0.3 }}
          className={`text-base md:text-lg text-gray-400 leading-relaxed ${alignmentClasses[align]}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeader;