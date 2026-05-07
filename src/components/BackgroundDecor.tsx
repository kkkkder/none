import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

export const FloatingHeart = ({ delay = 0, size = 24, x = '50%', duration = 10 }: { delay?: number, size?: number, x?: string, duration?: number }) => (
  <motion.div
    initial={{ y: '110vh', opacity: 0, x }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 0.4, 0.4, 0],
      x: [x, `calc(${x} + 20px)`, `calc(${x} - 20px)`, x]
    }}
    transition={{ 
      duration, 
      delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="fixed pointer-events-none z-0"
    style={{ left: 0 }}
  >
    <Heart 
      size={size} 
      fill="#ffb7c5" 
      className="text-white/40 opacity-60 filter blur-[1px]"
    />
  </motion.div>
);

export const BokehOrb = ({ delay = 0, size = 100, x = '50%', y = '50%' }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: [0.1, 0.3, 0.1],
      scale: [0.8, 1.2, 0.8],
      x: [0, 30, -30, 0],
      y: [0, -30, 30, 0]
    }}
    transition={{ 
      duration: 8 + Math.random() * 5, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className="fixed rounded-full pointer-events-none z-0 bg-pink-200/30 blur-[40px]"
    style={{ 
      width: size, 
      height: size, 
      left: x, 
      top: y 
    }}
  />
);

export const SparkleParticle = ({ delay = 0, size = 10, x = '50%', duration = 4 }: { delay?: number, size?: number, x?: string, duration?: number }) => (
  <motion.div
    initial={{ y: '110vh', opacity: 0, x, scale: 0.5 }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 0.8, 0.8, 0],
      scale: [0.5, 1.2, 0.5],
      rotate: [0, 180, 360],
      x: [x, `calc(${x} + 15px)`, `calc(${x} - 15px)`, x]
    }}
    transition={{ 
      duration, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className="fixed pointer-events-none z-0 text-yellow-300 drop-shadow-md"
    style={{ left: 0, fontSize: size }}
  >
    ✨
  </motion.div>
);

export const BackgroundDecor = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Hearts */}
      {[...Array(15)].map((_, i) => (
        <FloatingHeart 
          key={i} 
          delay={i * 1.5} 
          size={16 + Math.random() * 20} 
          x={`${Math.random() * 100}%`}
          duration={15 + Math.random() * 10}
        />
      ))}
      
      {/* Bokeh Orbs */}
      {[...Array(8)].map((_, i) => (
        <BokehOrb 
          key={i} 
          delay={i * 2} 
          size={150 + Math.random() * 200}
          x={`${Math.random() * 100}%`}
          y={`${Math.random() * 100}%`}
        />
      ))}

      {/* Floating Sparkles */}
      {[...Array(12)].map((_, i) => (
        <SparkleParticle 
          key={`sparkle-${i}`} 
          delay={i * 1.2} 
          size={12 + Math.random() * 16} 
          x={`${Math.random() * 100}%`}
          duration={10 + Math.random() * 8}
        />
      ))}

      {/* Soft Glow Gradients */}
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,#fff0f5_0%,#ffd1dc_100%)] opacity-80" />
    </div>
  );
};
