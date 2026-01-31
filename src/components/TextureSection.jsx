import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TextureSection.css';

gsap.registerPlugin(ScrollTrigger);

const TextureSection = () => {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const wordsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scale and blur effect on visual
      gsap.fromTo(visualRef.current, 
        {
          scale: 0.8,
          filter: 'blur(10px)',
          opacity: 0.5
        },
        {
          scale: 1,
          filter: 'blur(0px)',
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'center center',
            scrub: 1
          }
        }
      );

      // Stagger words animation
      gsap.from(wordsRef.current.children, {
        opacity: 0,
        scale: 0.8,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: wordsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="texture-section section" id="texture">
      <div className="container">
        <div className="texture-content text-center">
          <h2 className="texture-title">
            Feel The <span className="text-gradient">Jelly</span>
          </h2>
          
          <div ref={visualRef} className="texture-visual">
            <div className="jelly-blob"></div>
          </div>
          
          <div ref={wordsRef} className="texture-words">
            <div className="texture-word">
              <h3>Soft</h3>
              <p>Like a gentle touch</p>
            </div>
            <div className="texture-word">
              <h3>Chewy</h3>
              <p>Perfect bite every time</p>
            </div>
            <div className="texture-word">
              <h3>Glossy</h3>
              <p>Visually irresistible</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TextureSection;
