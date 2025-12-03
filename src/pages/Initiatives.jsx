import { motion } from 'framer-motion';
import { Users, Target, Lightbulb, Coffee, Home, MessageSquare, ArrowRight, Calendar, MapPin } from 'lucide-react';
import ParallaxBackground from '../components/ParallaxBackground';
import SectionHeader from '../components/SectionHeader';
import { motionVariants } from '../utils/motionVariants';

const Initiatives = () => {
  const initiatives = [
    {
      id: 1,
      title: 'Founders Talk',
      icon: Users,
      description: 'Monthly sessions featuring successful entrepreneurs sharing their journey, challenges, and insights with aspiring founders.',
      features: [
        'Interactive Q&A sessions',
        'Networking opportunities', 
        'Industry insights',
        'Mentorship connections'
      ],
      frequency: 'Monthly',
      nextEvent: 'Feb 15, 2024',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      title: 'Pitch Cafe',
      icon: Target,
      description: 'A relaxed environment where students can pitch their startup ideas, get feedback, and connect with potential co-founders and investors.',
      features: [
        'Idea validation',
        'Expert feedback',
        'Investor connections',
        'Co-founder matching'
      ],
      frequency: 'Bi-weekly',
      nextEvent: 'Feb 8, 2024',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      id: 3,
      title: 'Ideathon',
      icon: Lightbulb,
      description: '48-hour intensive ideation and prototyping event where teams compete to solve real-world problems with innovative solutions.',
      features: [
        'Problem-solving challenges',
        'Team formation',
        'Rapid prototyping',
        'Prize competitions'
      ],
      frequency: 'Quarterly',
      nextEvent: 'Mar 20-22, 2024',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      id: 4,
      title: 'Open House',
      icon: Home,
      description: 'Welcome event for new students to learn about entrepreneurship opportunities, meet the team, and explore how to get involved.',
      features: [
        'Information sessions',
        'Team introductions',
        'Resource showcase',
        'Sign-up opportunities'
      ],
      frequency: 'Semester start',
      nextEvent: 'Aug 1, 2024',
      gradient: 'from-green-400 to-teal-500'
    },
    {
      id: 5,
      title: 'Snack Chat',
      icon: MessageSquare,
      description: 'Informal weekly meetups over snacks where entrepreneurs discuss current trends, share experiences, and build community.',
      features: [
        'Casual networking',
        'Trend discussions',
        'Peer learning',
        'Community building'
      ],
      frequency: 'Weekly',
      nextEvent: 'Every Friday',
      gradient: 'from-pink-500 to-rose-500'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Pitch Cafe #15',
      date: 'February 8, 2024',
      time: '6:00 PM - 8:00 PM',
      location: 'Main Auditorium',
      type: 'pitch'
    },
    {
      title: 'Founders Talk with Sarah Johnson',
      date: 'February 15, 2024', 
      time: '7:00 PM - 8:30 PM',
      location: 'Seminar Hall',
      type: 'talk'
    },
    {
      title: 'Ideathon 2024 Registration Opens',
      date: 'February 20, 2024',
      time: 'All Day',
      location: 'Online',
      type: 'registration'
    }
  ];

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <ParallaxBackground className="py-24 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            animate="animate"
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-8">
              <span className="text-white">Our </span>
              <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 bg-clip-text text-transparent">
                Initiatives
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Discover the powerhouse initiatives that turn vision into ventures at VIPS . 
              From casual chats to intensive competitions, we offer programs for every stage of your entrepreneurial journey.
            </p>
          </motion.div>
        </div>
      </ParallaxBackground>

      {/* Initiatives Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Programs & Events"
            subtitle="Our Flagship Initiatives"
            description="Each initiative is designed to foster different aspects of entrepreneurship, from ideation to execution."
            className="mb-16"
          />

          <motion.div
            variants={motionVariants.staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-8"
          >
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.id}
                variants={motionVariants.fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${initiative.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${initiative.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <initiative.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {initiative.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{initiative.frequency}</span>
                        </span>
                        <span className="text-purple-400">{initiative.nextEvent}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {initiative.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <h4 className="text-white font-semibold">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {initiative.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                          className="flex items-center space-x-2 text-gray-400"
                        >
                          <div className={`w-2 h-2 bg-gradient-to-r ${initiative.gradient} rounded-full`} />
                          <span className="text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group/btn w-full py-3 bg-gradient-to-r ${initiative.gradient} text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <initiative.icon className="w-24 h-24 text-white" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Upcoming Events"
            subtitle="What's Next"
            description="Mark your calendars and don't miss these exciting upcoming events!"
            className="mb-16"
          />

          <motion.div
            variants={motionVariants.staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                variants={motionVariants.slideInLeft}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-gray-400 mt-1">
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.time}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-6 py-2 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    Register
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Get Involved CTA */}
      <section className="py-24 bg-gradient-to-r from-purple-900/50 via-black to-cyan-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-white">
              Ready to Get Involved?
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Join us in building the entrepreneurial ecosystem at VIPS . Whether you're looking to participate, volunteer, or lead an initiative, there's a place for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Join an Initiative
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-full transition-all duration-300"
              >
                Propose New Initiative
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Initiatives;