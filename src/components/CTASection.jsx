import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CTASection.css';

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current.children, {
        opacity: 0,
        y: 80,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="cta-section section" id="cta">
      <div className="container">
        <div ref={contentRef} className="cta-content text-center">
          <div className="cta-visual">
            <div className="product-showcase">
              <div className="showcase-glow"></div>
              <div className="product-emoji">🍓</div>
            </div>
          </div>
          
          <h2 className="cta-title">
            Experience The <span className="text-gradient">Jelly Magic</span>
          </h2>
          
          <p className="cta-description text-large">
            Dive into a world of strawberry bliss. Every bite is a celebration.
          </p>
          
          <button className="btn btn-primary">
            Discover More
          </button>
          
          <div className="cta-tagline">
            <p>Alpenliebe Just Jelly</p>
            <p className="tagline-sub">Pure. Soft. Irresistible.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
