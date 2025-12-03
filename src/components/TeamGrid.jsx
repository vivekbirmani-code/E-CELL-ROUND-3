import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MemberCard from './MemberCard';
import { motionVariants } from '../utils/motionVariants';
import teamData from '../data/team.json';

const TeamGrid = ({ showFilters = true, maxMembers = null, compact = false }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredMembers = activeFilter === 'All' 
    ? teamData.members 
    : teamData.members.filter(member => 
        member.track === activeFilter || member.role.includes(activeFilter)
      );

  const displayMembers = maxMembers 
    ? filteredMembers.slice(0, maxMembers) 
    : filteredMembers;

  const filterButtons = teamData.filters;

  return (
    <div className="space-y-8">
      {/* Filters */}
      {showFilters && (
        <motion.div
          variants={motionVariants.fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {filterButtons.map((filter, index) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-400 text-white shadow-lg'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-600/50'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Members Grid */}
      <motion.div
        layout
        className={`grid gap-6 ${
          compact 
            ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
            : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }`}
      >
        <AnimatePresence mode="wait">
          {displayMembers.map((member, index) => (
            <motion.div
              key={`${activeFilter}-${member.id}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ 
                duration: 0.3,
                delay: index * 0.05,
                layout: { duration: 0.3 }
              }}
            >
              <MemberCard 
                member={member} 
                index={index} 
                compact={compact}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {displayMembers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-gray-400 text-lg">
            No team members found for "{activeFilter}"
          </div>
        </motion.div>
      )}

      {/* Load More CTA (if limited) */}
      {maxMembers && filteredMembers.length > maxMembers && (
        <motion.div
          variants={motionVariants.fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-full transition-all duration-300"
          >
            View All Team Members ({filteredMembers.length - maxMembers} more)
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default TeamGrid;