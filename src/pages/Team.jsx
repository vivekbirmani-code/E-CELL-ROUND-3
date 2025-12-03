import { motion } from 'framer-motion';
import ParallaxBackground from '../components/ParallaxBackground';
import TeamGrid from '../components/TeamGrid';
import SectionHeader from '../components/SectionHeader';
import { motionVariants } from '../utils/motionVariants';

const Team = () => {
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
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                Team
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
              Meet the passionate minds behind E-Cell VIPS 's success. Our diverse team of students works tirelessly to build an entrepreneurial ecosystem that empowers every member of our community.
            </p>
          </motion.div>
        </div>
      </ParallaxBackground>

      {/* Leadership Message */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <motion.div
              variants={motionVariants.slideInLeft}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <SectionHeader
                title="Leading with Purpose"
                subtitle="Our Leadership Philosophy"
                align="left"
                description="At E-Cell VIPS , we believe that great leaders are made, not born. Our team structure encourages collaborative leadership, where every member has the opportunity to lead initiatives, drive innovation, and make a meaningful impact."
              />

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-2xl p-6 border border-purple-500/20">
                  <h3 className="text-lg font-bold text-white mb-3">Collaborative Leadership</h3>
                  <p className="text-gray-300">
                    We foster an environment where ideas from every team member are valued and where leadership is shared based on expertise and passion.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-cyan-400/10 to-pink-500/10 rounded-2xl p-6 border border-cyan-400/20">
                  <h3 className="text-lg font-bold text-white mb-3">Continuous Learning</h3>
                  <p className="text-gray-300">
                    Our team members are constantly learning, growing, and mentoring each other to build both technical and entrepreneurial skills.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={motionVariants.slideInRight}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative w-full h-80 rounded-2xl overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg" 
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-semibold text-lg">
                    "Together we build, together we grow."
                  </p>
                  <p className="text-purple-300 text-sm">E-Cell Team Motto</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Meet Our Team"
            subtitle="The People Behind the Vision"
            description="Our diverse team brings together students from various disciplines, united by a shared passion for entrepreneurship and innovation."
            className="mb-16"
          />

          <TeamGrid />
        </div>
      </section>

      {/* Join Team CTA */}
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
              Want to Join Our Team?
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              We're always looking for passionate individuals who want to make a difference in the entrepreneurial ecosystem. Join us in building the future of innovation at VIPS .
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Apply Now
            </motion.button>

            <div className="text-sm text-gray-400 mt-4">
              Applications open at the beginning of each semester. Follow us on social media for updates!
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Team;