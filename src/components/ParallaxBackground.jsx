import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxBackground = ({ children, className = '' }) => {
  const containerRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer1 = layer1Ref.current;
    const layer2 = layer2Ref.current;
    const layer3 = layer3Ref.current;

    if (!container || !layer1 || !layer2 || !layer3) return;

    // Parallax animation for different layers
    gsap.to(layer1, {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.to(layer2, {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.to(layer3, {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Floating animation for background elements
    gsap.to(layer1.children, {
      y: 20,
      duration: 4,
      ease: 'power2.inOut',
      stagger: 0.5,
      yoyo: true,
      repeat: -1,
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div ref={layer1Ref} className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-cyan-400/10 rounded-full blur-3xl" />
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl" />
        </div>
        <div ref={layer2Ref} className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 rounded-full blur-2xl" />
        </div>
        <div ref={layer3Ref} className="absolute inset-0">
          <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-gradient-to-r from-purple-500/20 to-transparent rounded-full blur-xl" />
          <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-cyan-400/10 to-transparent rounded-full blur-xl" />
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ParallaxBackground;