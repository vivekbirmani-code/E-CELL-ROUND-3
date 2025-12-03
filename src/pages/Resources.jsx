import { motion } from 'framer-motion';
import { BookOpen, Video, Link, FileText, ArrowRight, Download } from 'lucide-react';
import ResourcesHero from '../components/ResourcesHero';
import SectionHeader from '../components/SectionHeader';
import { motionVariants } from '../utils/motionVariants';

const Resources = () => {
  const resourceSections = [
    {
      id: 'guides',
      title: 'Startup Guides',
      icon: BookOpen,
      description: 'Comprehensive guides to help you navigate your entrepreneurial journey',
      items: [
        { title: 'The Lean Startup Methodology', type: 'PDF', size: '2.5 MB' },
        { title: 'Business Model Canvas Template', type: 'PDF', size: '1.2 MB' },
        { title: 'Market Research Guide', type: 'PDF', size: '3.1 MB' },
        { title: 'Funding Options for Startups', type: 'PDF', size: '2.8 MB' }
      ]
    },
    {
      id: 'pitchdecks',
      title: 'Pitch Deck Templates',
      icon: FileText,
      description: 'Professional pitch deck templates used by successful startups',
      items: [
        { title: 'Seed Stage Pitch Deck', type: 'PPTX', size: '5.2 MB' },
        { title: 'Series A Pitch Template', type: 'PPTX', size: '6.1 MB' },
        { title: 'Product Demo Presentation', type: 'PPTX', size: '4.5 MB' },
        { title: 'Investor Meeting Template', type: 'PPTX', size: '3.8 MB' }
      ]
    },
    {
      id: 'videos',
      title: 'Educational Videos',
      icon: Video,
      description: 'Watch and learn from industry experts and successful entrepreneurs',
      items: [
        { title: 'Founders Talk: Building Your First Startup', type: 'Video', duration: '45 min' },
        { title: 'Pitch Cafe Highlights', type: 'Video', duration: '32 min' },
        { title: 'How to Validate Your Idea', type: 'Video', duration: '28 min' },
        { title: 'Scaling Your Startup', type: 'Video', duration: '52 min' }
      ]
    },
    {
      id: 'links',
      title: 'Important Links',
      icon: Link,
      description: 'Curated collection of essential tools and platforms for entrepreneurs',
      items: [
        { title: 'Government Startup Schemes', type: 'External Link', url: '#' },
        { title: 'Legal Resources for Startups', type: 'External Link', url: '#' },
        { title: 'Funding Platforms Directory', type: 'External Link', url: '#' },
        { title: 'Startup Community Forums', type: 'External Link', url: '#' }
      ]
    }
  ];

  const ResourceCard = ({ item, type }) => (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h4 className="text-white font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
            {item.title}
          </h4>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs font-medium">
              {item.type}
            </span>
            {item.size && <span>{item.size}</span>}
            {item.duration && <span>{item.duration}</span>}
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {type === 'videos' ? (
            <Video className="w-4 h-4" />
          ) : type === 'links' ? (
            <ArrowRight className="w-4 h-4" />
          ) : (
            <Download className="w-4 h-4" />
          )}
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <main className="pt-16">
      <ResourcesHero />

      {/* Resources Sections */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {resourceSections.map((section, sectionIndex) => (
              <motion.div
                key={section.id}
                variants={motionVariants.fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                {/* Section Header */}
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white font-heading">
                      {section.title}
                    </h2>
                    <p className="text-gray-400 mt-1">{section.description}</p>
                  </div>
                </div>

                {/* Resource Items */}
                <motion.div
                  variants={motionVariants.staggerChildren}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {section.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      variants={motionVariants.fadeInUp}
                    >
                      <ResourceCard item={item} type={section.id} />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resource Spotlight */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Resource"
            subtitle="Spotlight"
            description="This month's highlighted resource to accelerate your entrepreneurial journey"
            className="mb-16"
          />

          <motion.div
            variants={motionVariants.scaleIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 rounded-3xl p-8 md:p-12 border border-white/10"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-sm font-semibold rounded-full">
                    Featured
                  </span>
                  <span className="text-gray-400 text-sm">Ultimate Guide</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white font-heading">
                  The Complete Entrepreneurship Handbook
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed">
                  A comprehensive 150-page guide covering everything from ideation to scaling. 
                  Written by our alumni and industry experts, this handbook has been downloaded 
                  over 10,000 times and continues to be our most popular resource.
                </p>

                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>PDF • 12.5 MB</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>10,000+ Downloads</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              <div className="relative">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotateY: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: 'easeInOut' 
                  }}
                  className="relative"
                >
                  <div className="w-full h-80 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl border-4 border-purple-500/30 flex items-center justify-center relative overflow-hidden">
                    <div className="text-center">
                      <BookOpen className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                      <div className="text-white font-bold text-xl mb-2">Handbook</div>
                      <div className="text-purple-300">150 Pages</div>
                    </div>
                    
                    {/* Floating Elements */}
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                        style={{
                          top: `${20 + i * 10}%`,
                          left: `${15 + i * 10}%`,
                        }}
                        animate={{
                          y: [0, -20, 0],
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 3 + i * 0.2,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 rounded-2xl blur-xl" />
                </motion.div>
              </div>
            </div>
          </motion.div>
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
              Need Specific Resources?
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Can't find what you're looking for? Reach out to us and we'll help you 
              find the right resources for your entrepreneurial journey.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Request Resources
            </motion.button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Resources;