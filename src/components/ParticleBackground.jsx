import { useState, useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const animationFrameId = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Generate random particles with initial velocities (confined to top 300px)
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * 280, // Keep within top 300px with some margin
      vx: 0,
      vy: 0,
      size: Math.random() * 4 + 1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      hue: Math.random() * 60 + 280, // Pink to purple range for lighter colors
      delay: Math.random() * 0.5 + 0.5, // Delay factor for natural movement
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => {
          // Calculate distance from mouse
          const dx = mouseRef.current.x - particle.x;
          const dy = mouseRef.current.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Apply force based on distance with smooth acceleration
          const maxDistance = 200;
          const attraction = 0.02; // Attraction strength
          const damping = 0.95; // Velocity damping for smooth movement
          
          let vx = particle.vx;
          let vy = particle.vy;
          
          if (distance < maxDistance && distance > 0) {
            const force = (1 - distance / maxDistance) * attraction;
            vx += (dx / distance) * force * particle.delay;
            vy += (dy / distance) * force * particle.delay;
          }
          
          // Add ambient movement
          vx += particle.speedX;
          vy += particle.speedY;
          
          // Apply damping for smooth deceleration
          vx *= damping;
          vy *= damping;
          
          // Update position
          let newX = particle.x + vx;
          let newY = particle.y + vy;
          
          // Wrap around screen edges horizontally
          if (newX < -10) newX = window.innerWidth + 10;
          if (newX > window.innerWidth + 10) newX = -10;
          
          // Keep particles within top 300px area
          if (newY < -10) newY = 290;
          if (newY > 290) newY = -10;
          
          return { 
            ...particle, 
            x: newX, 
            y: newY,
            vx: vx,
            vy: vy
          };
        })
      );
      
      animationFrameId.current = requestAnimationFrame(animateParticles);
    };

    animationFrameId.current = requestAnimationFrame(animateParticles);
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div className="particle-container">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: `hsl(${particle.hue}, 85%, 75%)`,
            boxShadow: `0 0 ${particle.size * 4}px hsl(${particle.hue}, 85%, 75%)`,
            transition: 'none',
          }}
        />
      ))}
      <div 
        className="cursor-glow"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
    </div>
  );
};

export default ParticleBackground;