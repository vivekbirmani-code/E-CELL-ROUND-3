import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Instagram, Twitter, Youtube, Facebook, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motionVariants } from '../utils/motionVariants';
import NewsletterForm from './NewsletterForm';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    initiatives: [
      'Founders Talk',
      'Pitch Cafe', 
      'Ideathon',
      'Open House',
      'Snack Chat'
    ],
    more: [
      'Resources',
      'FAQs',
      'Video Highlights',
      'Important Links'
    ],
    useful: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'Our Team', path: '/team' },
      { name: 'Initiatives', path: '/initiatives' },
      { name: 'Gallery', path: '/gallery' },
      { name: 'Contact', path: '/contact' }
    ]
  };

  const socialLinks = [
    { icon: Linkedin, url: '#', name: 'LinkedIn' },
    { icon: Instagram, url: '#', name: 'Instagram' },
    { icon: Twitter, url: '#', name: 'Twitter' },
    { icon: Youtube, url: '#', name: 'YouTube' },
    { icon: Facebook, url: '#', name: 'Facebook' }
  ];

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 border-t border-white/10 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-cyan-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-8 mb-12">
          {/* Brand and Newsletter */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Entrepreneurship Cell of VIPS 
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Driving innovation and entrepreneurial spirit among students, creating tomorrow's leaders and changemakers.
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Subscribe to Our Newsletters
              </h4>
              <NewsletterForm />
            </div>
          </motion.div>

          {/* Our Initiatives */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Our Initiatives</h4>
            <ul className="space-y-2">
              {footerLinks.initiatives.map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link 
                    to="/initiatives" 
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* More */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">More</h4>
            <ul className="space-y-2">
              {footerLinks.more.map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <Link 
                    to="/resources" 
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Useful Links</h4>
            <ul className="space-y-2">
              {footerLinks.useful.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Contact Information */}
        <motion.div
          variants={motionVariants.fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/10 pt-8 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Address */}
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  E-Cell Room,<br />
                  Students Activity Center,<br />
                  VIPS , Okhla Phase III<br />
                  New , 110020
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <a 
                href="mailto:ecell@VIPSd.ac.in"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm"
              >
                ecell@VIPSd.ac.in
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-sm mb-4 md:mb-0 flex items-center"
          >
            <span>© {currentYear} E-Cell VIPS . All rights reserved.</span>
            <Heart className="w-4 h-4 text-pink-500 mx-2" />
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex items-center space-x-4"
          >
            {socialLinks.map(({ icon: Icon, url, name }, index) => (
              <motion.a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.2,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="w-10 h-10 bg-gray-800/50 hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-400 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 group"
                aria-label={name}
              >
                <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;