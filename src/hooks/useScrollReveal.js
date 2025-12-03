import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollReveal = (options = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const {
      trigger = element,
      start = 'top 80%',
      end = 'bottom 20%',
      animation = { opacity: 1, y: 0, duration: 0.6 },
      stagger = 0,
    } = options;

    gsap.fromTo(
      element.children || element,
      {
        opacity: 0,
        y: 30,
      },
      {
        ...animation,
        stagger,
        scrollTrigger: {
          trigger,
          start,
          end,
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return elementRef;
};