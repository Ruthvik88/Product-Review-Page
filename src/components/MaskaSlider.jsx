import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { PRODUCTS } from "../data/products"; // Ensure you created the file above

// Master Layout Config (Based on your attached file values)
const LAYOUT = {
  wheelSize: '60vw',      
  wheelTop: '28%',        // Pinned "P" Spot
  contentTop: '60%',      // Clears the jar
  jarOffset: '60px'       // Stick out amount
};

export default function MaskaSlider() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const infoRef = useRef(null);

  const len = PRODUCTS.length;
  const rotationAngle = 360 / len;
  const activeIndex = ((slideIndex % len) + len) % len;
  const activeProduct = PRODUCTS[activeIndex];

  // Logic Helpers
  const handleNext = () => setSlideIndex((p) => p + 1);
  const handlePrev = () => setSlideIndex((p) => p - 1);
  const handleJarClick = (idx) => {
    let diff = idx - activeIndex;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    setSlideIndex((p) => p + diff);
  };

  // Auto-Play & Animation Hooks
  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [isHovering]);

  useEffect(() => {
    gsap.fromTo(infoRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" });
  }, [slideIndex]);

  return (
    <div className="slider-container" style={{ backgroundColor: activeProduct.color, position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden', padding: 0 }}>
      
      {/* 1. TOP LEFT TEXT */}
      <div className="top-left-text" style={{ position: 'absolute', top: '100px', left: '40px', zIndex: 60 }}>
        <span className="small-text">What people say</span> <br />
        <span className="big-text">Real Taste.<br/>Real Stories.</span>
      </div>

      {/* 2. HEADER */}
      <div style={{ position: 'absolute', top: '12%', left: '50%', transform: 'translateX(-50%)', zIndex: 40, textAlign: 'center', width: '100%' }}>
        <h3 style={{ textTransform: "uppercase", letterSpacing: "5px", color: "#222", opacity: 0.8, fontSize: "1rem", fontWeight: "800" }}>
           ⭐ Featured Top Reviews
        </h3>
      </div>

      {/* 3. THE WHEEL */}
      <div 
        className="wheel-wrapper"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        style={{ 
          transform: `translateX(-50%) rotate(-${slideIndex * rotationAngle}deg)`,
          position: 'absolute',
          top: LAYOUT.wheelTop,       
          left: '50%',
          width: LAYOUT.wheelSize,    
          height: LAYOUT.wheelSize,   
          borderRadius: '50%',
          border: '2px dashed rgba(0,0,0,0.08)',
          zIndex: 10
        }}
      >
        {PRODUCTS.map((item, index) => (
          <div
            key={item.id}
            className={`wheel-item ${index === activeIndex ? "active-jar" : ""}`}
            onClick={() => handleJarClick(index)}
            style={{
              position: 'absolute',
              top: `-${LAYOUT.jarOffset}`,
              left: '50%',
              width: '180px',
              // Auto-calculate radius: (60vw / 2) + 60px
              transformOrigin: `50% calc(${parseInt(LAYOUT.wheelSize)/2}vw + ${LAYOUT.jarOffset})`, 
              transform: `translateX(-50%) rotate(${index * rotationAngle}deg)`,
              transition: 'all 0.5s ease',
              cursor: 'pointer'
            }}
          >
            <img 
              src={item.image} 
              alt={item.name} 
              style={{
                width: '100%',
                filter: index === activeIndex ? 'drop-shadow(0 20px 30px rgba(0,0,0,0.3))' : 'blur(2px)',
                opacity: index === activeIndex ? 1 : 0.5,
                transform: index === activeIndex ? 'scale(1.2)' : 'scale(1)',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
        ))}
      </div>

      {/* 4. TEXT CONTENT */}
      <div 
        className="content-area"
        ref={infoRef}
        style={{
          position: 'absolute',
          top: LAYOUT.contentTop,     
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          width: '100%',
          maxWidth: '800px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none'
        }}
      >
        <h1 className="title" style={{ fontSize: '3.5rem', marginBottom: '10px', lineHeight: '1.1', color: '#222' }}>
          {activeProduct.name}
        </h1>
        
        <div className="review-box" style={{ pointerEvents: 'auto', marginBottom: '20px', padding: '20px 30px', backgroundColor: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(10px)', borderRadius: '20px' }}>
          <p className="review-text" style={{ fontSize: '1.1rem' }}>{activeProduct.review}</p>
          <p className="user-name" style={{ marginTop: '10px' }}>- {activeProduct.user}</p>
        </div>

        <button className="shop-btn" style={{ pointerEvents: 'auto' }}>
          Add to Cart <span>🛒</span>
        </button>
      </div>

      {/* 5. CONTROLS */}
      <div className="controls" style={{ top: '50%' }}>
        <button className="btn" onClick={handlePrev}>←</button>
        <button className="btn" onClick={handleNext}>→</button>
      </div>
    </div>
  );
}