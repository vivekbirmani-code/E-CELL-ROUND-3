import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Check, AlertCircle } from 'lucide-react';
import { motionVariants } from '../utils/motionVariants';

const NewsletterForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'
  const [message, setMessage] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus('success');
      setMessage('Successfully subscribed to our newsletter!');
      setEmail('');
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 3000);
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'loading':
        return (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
          />
        );
      case 'success':
        return <Check className="w-5 h-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Mail className="w-5 h-5 text-gray-400" />;
    }
  };

  const getInputStyles = () => {
    const baseStyles = "flex-1 px-4 py-3 bg-gray-800/50 border rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300";
    
    switch (status) {
      case 'success':
        return `${baseStyles} border-green-400 focus:ring-green-400/50 focus:border-green-400`;
      case 'error':
        return `${baseStyles} border-red-400 focus:ring-red-400/50 focus:border-red-400`;
      default:
        return `${baseStyles} border-gray-600 focus:ring-purple-500/50 focus:border-purple-500`;
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "px-6 py-3 font-semibold rounded-r-lg transition-all duration-300 flex items-center justify-center min-w-[120px]";
    
    switch (status) {
      case 'loading':
        return `${baseStyles} bg-purple-500 text-white cursor-not-allowed`;
      case 'success':
        return `${baseStyles} bg-green-500 text-white`;
      case 'error':
        return `${baseStyles} bg-red-500 text-white hover:bg-red-600`;
      default:
        return `${baseStyles} bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:shadow-lg`;
    }
  };

  return (
    <motion.div
      variants={motionVariants.fadeInUp}
      initial="initial"
      animate="animate"
      className="max-w-md"
    >
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled={status === 'loading'}
          className={getInputStyles()}
          aria-label="Email address"
        />
        
        <motion.button
          type="submit"
          disabled={status === 'loading'}
          whileHover={status === 'idle' ? { scale: 1.02 } : {}}
          whileTap={status === 'idle' ? { scale: 0.98 } : {}}
          className={getButtonStyles()}
        >
          {getStatusIcon()}
          {status === 'loading' ? 'Joining...' : 'Subscribe'}
        </motion.button>
      </form>

      {/* Status Message */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`mt-3 text-sm flex items-center space-x-2 ${
              status === 'success' 
                ? 'text-green-400' 
                : status === 'error' 
                  ? 'text-red-400' 
                  : 'text-gray-400'
            }`}
          >
            {getStatusIcon()}
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Note */}
      {status === 'idle' && !message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-2 text-xs text-gray-500"
        >
          We respect your privacy. Unsubscribe at any time.
        </motion.p>
      )}
    </motion.div>
  );
};

export default NewsletterForm;