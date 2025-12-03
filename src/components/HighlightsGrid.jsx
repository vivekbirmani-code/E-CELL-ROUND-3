import { motion } from 'framer-motion';
import EventCard from './EventCard';
import SectionHeader from './SectionHeader';
import { motionVariants } from '../utils/motionVariants';
import eventsData from '../data/events.json';

const HighlightsGrid = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Recent Highlights"
          subtitle="What's Coming Up Next"
          description="Discover our latest initiatives and upcoming events that are shaping the entrepreneurial landscape at VIPS ."
          className="mb-16"
        />

        <motion.div
          variants={motionVariants.staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {eventsData.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HighlightsGrid;