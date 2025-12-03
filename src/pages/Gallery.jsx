import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import ParallaxBackground from '../components/ParallaxBackground';
import { motionVariants } from '../utils/motionVariants';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');

  const galleryImages = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg",
      title: "Team Collaboration",
      category: "Events",
      description: "Our team working together on innovative projects"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg",
      title: "Digital India Launch",
      category: "Events",
      description: "The Digital India Future Labs launch event"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
      title: "Innovation Workshop",
      category: "Workshops",
      description: "Students engaged in hands-on learning"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg",
      title: "Success Stories",
      category: "Achievements",
      description: "Celebrating entrepreneurial milestones"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      title: "Networking Session",
      category: "Events",
      description: "Building connections in the startup ecosystem"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg",
      title: "Pitch Presentation",
      category: "Competitions",
      description: "Students presenting their innovative ideas"
    },
    {
      id: 7,
      src: "https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg",
      title: "Tech Demo",
      category: "Workshops",
      description: "Showcasing latest technology innovations"
    },
    {
      id: 8,
      src: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
      title: "Startup Awards",
      category: "Achievements",
      description: "Recognizing outstanding entrepreneurial efforts"
    }
  ];

  const categories = ['All', 'Events', 'Workshops', 'Competitions', 'Achievements'];

  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction) => {
    if (!selectedImage) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredImages.length
      : currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    
    setSelectedImage(filteredImages[nextIndex]);
  };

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
            <div className="flex items-center justify-center mb-8">
              <Camera className="w-12 h-12 text-cyan-400 mr-4" />
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading">
                <span className="text-white">Our </span>
                <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 bg-clip-text text-transparent">
                  Gallery
                </span>
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Explore snapshots from our past events, projects, and artistic work. 
              Each image tells a story of innovation, collaboration, and entrepreneurial spirit.
            </p>
          </motion.div>
        </div>
      </ParallaxBackground>

      {/* Gallery Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <motion.div
            variants={motionVariants.fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-400 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-600/50'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Image Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="wait">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={`${filter}-${image.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.3,
                    delay: index * 0.05,
                    layout: { duration: 0.3 }
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 cursor-pointer"
                  onClick={() => openModal(image)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                      <p className="text-gray-300 text-sm">{image.category}</p>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-semibold rounded-full">
                      {image.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Camera className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <div className="text-gray-400 text-xl">No images found for "{filter}"</div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain max-h-[70vh]"
                />
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-sm font-semibold rounded-full">
                      {selectedImage.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h2>
                  <p className="text-gray-300">{selectedImage.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;