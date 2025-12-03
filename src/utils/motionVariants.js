export const motionVariants = {
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  },
  
  staggerChildren: {
    animate: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  },
  
  hoverLift: {
    whileHover: { 
      scale: 1.02,
      transition: { duration: 0.2, ease: "easeOut" }
    }
  },
  
  underline: {
    initial: { width: '0%' },
    animate: { width: '100%' },
    transition: { duration: 0.3, ease: "easeOut" }
  },
  
  accordion: {
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        height: {
          duration: 0.3,
          ease: "easeOut"
        },
        opacity: {
          duration: 0.25,
          delay: 0.1
        }
      }
    },
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        height: {
          duration: 0.3,
          ease: "easeOut"
        },
        opacity: {
          duration: 0.25
        }
      }
    }
  },

  slideInLeft: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  },

  slideInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: "easeOut" }
  }
};