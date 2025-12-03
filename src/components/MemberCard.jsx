import { motion } from 'framer-motion';
import { Linkedin, Instagram, Twitter } from 'lucide-react';
import { motionVariants } from '../utils/motionVariants';

const MemberCard = ({ member, index, compact = false }) => {
  const socialIcons = {
    linkedin: Linkedin,
    instagram: Instagram,
    x: Twitter,
  };

  return (
    <motion.div
      variants={motionVariants.fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.02,
        rotateY: 5,
        rotateX: 5,
        z: 50,
      }}
      className={`group relative bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-purple-500/50 ${
        compact ? 'p-4' : 'p-6'
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Avatar */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className={`relative ${compact ? 'mb-3' : 'mb-4'} mx-auto`}
      >
        <div className={`relative ${compact ? 'w-20 h-20' : 'w-24 h-24'} mx-auto`}>
          <img
            src={member.avatar}
            alt={member.name}
            className="w-full h-full rounded-full object-cover border-2 border-purple-500/50 group-hover:border-cyan-400/70 transition-colors duration-300"
          />
          {/* Avatar Glow Ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 animate-glow transition-opacity duration-500" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="text-center relative z-10">
        {/* Name */}
        <motion.h3
          className={`${compact ? 'text-lg' : 'text-xl'} font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300`}
        >
          {member.name}
        </motion.h3>

        {/* Role */}
        <motion.p
          className={`${compact ? 'text-sm' : 'text-base'} text-purple-400 font-medium mb-1`}
        >
          {member.role}
        </motion.p>

        {/* Track */}
        <motion.span
          className={`inline-block px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 text-cyan-400 ${compact ? 'text-xs' : 'text-sm'} font-medium rounded-full border border-cyan-400/30 mb-3`}
        >
          {member.track}
        </motion.span>

        {/* Bio */}
        {!compact && member.bio && (
          <motion.p
            className="text-gray-400 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {member.bio}
          </motion.p>
        )}

        {/* Social Links */}
        <motion.div
          className="flex items-center justify-center space-x-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {Object.entries(member.socials).map(([platform, url]) => {
            const IconComponent = socialIcons[platform];
            if (!IconComponent) return null;

            return (
              <motion.a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.2,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.9 }}
                className={`${compact ? 'w-8 h-8' : 'w-10 h-10'} bg-gray-700/50 hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-400 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 group/icon`}
              >
                <IconComponent className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} group-hover/icon:scale-110 transition-transform`} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      {/* Hover Effects */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Corner Glows */}
        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-br-full" />
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-cyan-400/20 to-transparent rounded-tl-full" />
        
        {/* Edge Glow */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-gradient-to-r ring-from-purple-500/50 ring-to-cyan-400/50" />
      </motion.div>
    </motion.div>
  );
};

export default MemberCard;