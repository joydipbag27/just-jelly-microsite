import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const overlayRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  const frameCount = 80;
  const images = useRef([]);
  const frameIndex = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.7;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const loadImages = async () => {
      const imagePromises = [];
      const frameIndices = [];
      for (let i = 1; i <= 200; i += 3) {
        if (frameIndices.length < frameCount) {
          frameIndices.push(i);
        }
      }
      
      frameIndices.forEach((frameNum, index) => {
        const img = new Image();
        const paddedNum = String(frameNum).padStart(3, '0');
        img.src = `/justJelly scenes/ezgif-frame-${paddedNum}.jpg`;
        
        const promise = new Promise((resolve, reject) => {
          img.onload = () => {
            setLoadingProgress(Math.round(((index + 1) / frameIndices.length) * 100));
            resolve();
          };
          img.onerror = reject;
        });
        
        images.current[index] = img;
        imagePromises.push(promise);
      });
      
      await Promise.all(imagePromises);
      setImagesLoaded(true);
      render(0);
    };

    loadImages();

    const render = (index) => {
      if (images.current[index]) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        const img = images.current[index];
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasAspect > imgAspect) {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgAspect;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgAspect;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        }
        
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    if (imagesLoaded) {
      // Fade out overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      });

      const animation = gsap.to(frameIndex, {
        current: frameCount - 1,
        snap: 'current',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 0.5,
          pin: true,
          onUpdate: (self) => {
            const index = Math.round(frameIndex.current);
            render(index);
          }
        }
      });

      return () => {
        animation.scrollTrigger?.kill();
        window.removeEventListener('resize', setCanvasSize);
      };
    }

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [imagesLoaded]);

  return (
    <section ref={sectionRef} className="hero-section" id="hero">
      <div className="hero-gradient-overlay"></div>
      <canvas ref={canvasRef} className="hero-canvas" />
      
      {!imagesLoaded && (
        <div className="hero-loader">
          <div className="loader-content">
            <div className="loader-brand">
              <h1 className="brand-name">Alpenliebe</h1>
              <h2 className="product-name">Just Jelly</h2>
            </div>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading Experience</p>
            <div className="loader-progress">
              <div 
                className="loader-progress-bar" 
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>
            <p className="loader-percentage">{loadingProgress}%</p>
          </div>
        </div>
      )}
      
      <div ref={overlayRef} className="hero-text-overlay">
        <div className="hero-text-content">
          <h1 className="hero-title">
            Experience The
            <span className="hero-highlight">Jelly Magic</span>
          </h1>
          <p className="hero-subtitle">Real Strawberry. Real Taste. Real Joy.</p>
        </div>
      </div>
      
      {imagesLoaded && (
        <div className="hero-scroll-indicator">
          <p>Scroll to explore</p>
          <div className="scroll-arrow"></div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
