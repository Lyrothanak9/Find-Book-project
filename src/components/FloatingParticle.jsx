import React, { useState } from 'react';

const createParticles = (count = 20) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    width: `${Math.random() * 3 + 1}px`,
    height: `${Math.random() * 3 + 1}px`,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    animation: `float ${Math.random() * 10 + 5}s infinite`,
  }));

const FloatingParticle = () => {
  const [particles] = useState(() => createParticles(20));

  return (
    <div className='absolute inset-0 overflow-hidden pointer-events-none'>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className='absolute bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full'
          style={{
            width: particle.width,
            height: particle.height,
            top: particle.top,
            left: particle.left,
            animation: particle.animation,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticle;