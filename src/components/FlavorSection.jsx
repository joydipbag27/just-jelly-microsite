import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './FlavorSection.css';

gsap.registerPlugin(ScrollTrigger);

const FlavorSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in content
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

      // Parallax effect on visual
      gsap.to(visualRef.current, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="flavor-section section" id="flavor">
      <div className="container">
        <div className="flavor-grid">
          <div ref={visualRef} className="flavor-visual">
            <div className="flavor-visual-inner">
              <div className="strawberry-circle float-animation"></div>
            </div>
          </div>
          
          <div ref={contentRef} className="flavor-content">
            <h2 className="flavor-title">
              Real <span className="text-gradient">Strawberry</span> Feel
            </h2>
            <p className="flavor-description text-large">
              Experience the authentic taste of fresh strawberries in every bite. 
              Juicy, soft, and absolutely irresistible.
            </p>
            <div className="flavor-features">
              <div className="flavor-feature">
                <span className="feature-icon">🍓</span>
                <h3>Fresh & Juicy</h3>
                <p>Bursting with real strawberry flavor</p>
              </div>
              <div className="flavor-feature">
                <span className="feature-icon">✨</span>
                <h3>Perfectly Soft</h3>
                <p>Smooth, jelly-like texture</p>
              </div>
              <div className="flavor-feature">
                <span className="feature-icon">💖</span>
                <h3>Pure Delight</h3>
                <p>Every piece is a moment of joy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlavorSection;
