import { useState, useEffect } from 'react';

const HorizonBorder = () => {
  const [burstParticles, setBurstParticles] = useState([]);

  useEffect(() => {
    // Periodic burst effect
    const burstInterval = setInterval(() => {
      const burstX = Math.random() * window.innerWidth;
      const newBurst = Array.from({ length: 15 }, (_, i) => ({
        id: `burst-${Date.now()}-${i}`,
        startX: burstX,
        startY: 300,
        x: burstX + (Math.random() - 0.5) * 200,
        y: 300 - Math.random() * 150,
        size: Math.random() * 4 + 1,
        // Most particles green (80%), some accent colors (20%)
        hue: Math.random() < 0.8 
          ? Math.random() * 40 + 100  // Green hues (100-140)
          : Math.random() * 60 + 280, // Occasional pink/purple
        isGreen: Math.random() < 0.8,
        lifetime: 2000,
        created: Date.now(),
      }));
      
      setBurstParticles(prev => [...prev, ...newBurst]);
      
      // Clean up old burst particles
      setTimeout(() => {
        setBurstParticles(prev => 
          prev.filter(p => Date.now() - p.created < 2000)
        );
      }, 2100);
    }, 3000 + Math.random() * 2000); // Random interval between 3-5 seconds

    return () => clearInterval(burstInterval);
  }, []);

  return (
    <>
      {/* Blurred distorted border */}
      <div className="horizon-border">
        <svg 
          className="border-wave" 
          viewBox="0 0 1200 100" 
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="turbulence">
              <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.02" 
                numOctaves="3" 
                result="turbulence"
              />
              <feDisplacementMap 
                in2="turbulence" 
                in="SourceGraphic" 
                scale="5" 
                xChannelSelector="R" 
                yChannelSelector="G"
              />
            </filter>
          </defs>
          <path 
            d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z" 
            fill="url(#borderGradient)"
            filter="url(#turbulence)"
            opacity="0.8"
          />
          <defs>
            <linearGradient id="borderGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(26, 61, 26, 0.2)" />
              <stop offset="50%" stopColor="rgba(26, 61, 26, 0.6)" />
              <stop offset="100%" stopColor="rgba(14, 46, 14, 0.9)" />
            </linearGradient>
          </defs>
        </svg>
      </div>


      {/* Burst particles */}
      <div className="burst-particles">
        {burstParticles.map(particle => (
          <div
            key={particle.id}
            className="burst-particle"
            style={{
              '--startX': `${particle.startX}px`,
              '--startY': `${particle.startY}px`,
              '--endX': `${particle.x}px`,
              '--endY': `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: particle.isGreen 
                ? `hsl(${particle.hue}, 70%, 35%)` // Darker green for grass particles
                : `hsl(${particle.hue}, 85%, 70%)`, // Brighter for accent particles
              boxShadow: particle.isGreen
                ? `0 0 ${particle.size * 3}px hsl(${particle.hue}, 70%, 35%)`
                : `0 0 ${particle.size * 4}px hsl(${particle.hue}, 85%, 70%)`,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default HorizonBorder;