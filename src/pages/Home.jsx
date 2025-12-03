import Hero from '../components/Hero';
// import GradientBar from '../components/GradientBar';
import QuoteBanner from '../components/QuoteBanner';
import VisionSection from '../components/VisionSection';
import HighlightsGrid from '../components/HighlightsGrid';
import ECellEngine from '../components/ECellEngine';
import TeamSection from '../components/TeamSection';
import GalleryCarousel from '../components/GalleryCarousel';
import Testimonial from '../components/Testimonial';
import FAQ from '../components/FAQ';

const Home = () => {
  return (
    <main>
      {/* <GradientBar /> */}
      <Hero />
      <QuoteBanner />
      <VisionSection />
      <HighlightsGrid />
      <ECellEngine />
      <TeamSection />
      <GalleryCarousel />
      <Testimonial />
      <FAQ />
    </main>
  );
};

export default Home;