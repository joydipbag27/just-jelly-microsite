import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProductDetails.css';

gsap.registerPlugin(ScrollTrigger);

const ProductDetails = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger animation for stats
      gsap.from(statsRef.current.children, {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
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
    <section ref={sectionRef} className="product-details section" id="details">
      <div className="container">
        <div className="details-content text-center">
          <h2 className="details-title">
            Premium <span className="text-gradient">Quality</span>
          </h2>
          
          <div className="highlight-stat">
            <div className="stat-number">25%</div>
            <div className="stat-label">Real Fruit Pulp</div>
            <p className="stat-description">
              Made with authentic strawberry pulp for an unmatched taste experience
            </p>
          </div>
          
          <div ref={statsRef} className="details-grid">
            <div className="detail-card">
              <div className="detail-icon">🌟</div>
              <h3>Premium Ingredients</h3>
              <p>Only the finest strawberries make it into every Just Jelly pack</p>
            </div>
            
            <div className="detail-card">
              <div className="detail-icon">💎</div>
              <h3>Perfect Texture</h3>
              <p>Expertly crafted for the ideal soft, chewy consistency</p>
            </div>
            
            <div className="detail-card">
              <div className="detail-icon">🎯</div>
              <h3>Zero Compromise</h3>
              <p>No artificial colors or flavors, just pure strawberry goodness</p>
            </div>
            
            <div className="detail-card">
              <div className="detail-icon">❤️</div>
              <h3>Made with Love</h3>
              <p>Each piece is a testament to our commitment to quality</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
