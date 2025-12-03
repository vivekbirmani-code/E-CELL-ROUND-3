import { motion } from 'framer-motion';
import { Target, Users, Trophy, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ParallaxBackground from '../components/ParallaxBackground';
import SectionHeader from '../components/SectionHeader';
import { motionVariants } from '../utils/motionVariants';
import { useScrollReveal } from '../hooks/useScrollReveal';

const About = () => {
  const timelineRef = useScrollReveal({ stagger: 0.2 });

  const milestones = [
    {
      year: '2020',
      title: 'E-Cell Founded',
      description: 'Established the entrepreneurship cell to foster innovation at VIPS ',
      icon: Lightbulb
    },
    {
      year: '2021',
      title: 'First PitchCafe',
      description: 'Launched our flagship event connecting students with industry mentors',
      icon: Target
    },
    {
      year: '2022', 
      title: 'Digital India Launch',
      description: 'Hosted the Digital India Future Labs event with government officials',
      icon: Trophy
    },
    {
      year: '2023',
      title: '500+ Events',
      description: 'Reached milestone of organizing over 500 events and initiatives',
      icon: Users
    }
  ];

  const stats = [
    { number: '5,00,000+', label: 'People Reached' },
    { number: '500+', label: 'Events Conducted' },
    { number: '50+', label: 'Startups Mentored' },
    { number: '100+', label: 'Active Members' }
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
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                E-Cell VIPS 
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
              We are a community of dreamers, builders, and leaders shaping the entrepreneurial ecosystem at VIPS  and beyond.
            </p>

            <motion.div
              variants={motionVariants.fadeInUp}
              transition={{ delay: 0.3 }}
            >
              <Link to="/team">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 mx-auto"
                >
                  <span>Meet Our Team</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </ParallaxBackground>

      {/* Mission Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={motionVariants.slideInLeft}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <SectionHeader
                title="Our Mission"
                subtitle="Driven by Purpose"
                align="left"
                description="E-Cell VIPS  exists to cultivate an entrepreneurial mindset among students, providing them with the tools, knowledge, and network needed to transform innovative ideas into successful ventures."
              />

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-2xl p-6 border border-purple-500/20">
                  <h3 className="text-xl font-bold text-white mb-3">Vision</h3>
                  <p className="text-gray-300 leading-relaxed">
                    To be the premier entrepreneurship hub that transforms VIPS  into a breeding ground for innovation, where every student is empowered to think like an entrepreneur and create solutions for tomorrow's challenges.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-cyan-400/10 to-pink-500/10 rounded-2xl p-6 border border-cyan-400/20">
                  <h3 className="text-xl font-bold text-white mb-3">Values</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Innovation, Collaboration, Excellence, and Impact drive everything we do. We believe in learning by doing, failing fast, and building a supportive ecosystem where ideas flourish.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={motionVariants.slideInRight}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={motionVariants.scaleIn}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center group hover:border-purple-500/50 transition-all duration-300"
                >
                  <motion.div
                    className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent mb-2"
                    whileHover={{ scale: 1.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Journey"
            subtitle="Milestones & Achievements"
            description="From humble beginnings to becoming a driving force of entrepreneurship at VIPS ."
            className="mb-16"
          />

          <div ref={timelineRef} className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-purple-500 to-cyan-400" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={motionVariants.fadeInUp}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                  >
                    <div className="text-2xl font-bold text-purple-400 mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full flex items-center justify-center border-4 border-black">
                  <milestone.icon className="w-6 h-6 text-white" />
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready to Join Our Community?
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Whether you're looking to start your own venture, learn about entrepreneurship, or contribute to our growing ecosystem, there's a place for you at E-Cell VIPS .
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Get in Touch
                </motion.button>
              </Link>
              
              <Link to="/initiatives">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-full transition-all duration-300"
                >
                  Explore Initiatives
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;