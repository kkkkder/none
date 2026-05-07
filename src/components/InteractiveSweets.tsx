import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

const SWEETS = [
  { emoji: '🍓', label: 'strawberry' },
  { emoji: '🧁', label: 'cupcake' },
  { emoji: '🍬', label: 'candy' },
  { emoji: 'macaron', label: 'macaron', custom: '🍡' }, // Using mochi as macaron placeholder or emoji
  { emoji: '🍭', label: 'lollipop' },
  { emoji: '🍰', label: 'cake' },
];

const PRAISES = [
  "good girl ♡",
  "my sweet girl",
  "you make me so happy",
  "come here pretty girl",
  "my little doll",
  "you're so pretty baby",
  "my perfect girl",
  "my angel",
  "my dolly",
  "my sweet stunning girl",
  "the prettiest girl in the whole world",
  "my love",
  "my everything",
  "I'd die for you sweetheart",
  "my property",
  "my wife",
];

export const InteractiveSweets = () => {
  const [items, setItems] = useState<{ id: number; x: number; y: number; sweet: typeof SWEETS[0] }[]>([]);
  const [activePraise, setActivePraise] = useState<string | null>(null);
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    // Randomly spawn sweets in the section
    const interval = setInterval(() => {
      if (items.length < 6) {
        setItems(prev => [
          ...prev, 
          { 
            id: Date.now(), 
            x: 10 + Math.random() * 80, 
            y: 10 + Math.random() * 80, 
            sweet: SWEETS[Math.floor(Math.random() * SWEETS.length)] 
          }
        ]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [items]);

  const handleSweetClick = (id: number, x: number, y: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
    
    // Show praise message
    setActivePraise(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
    setTimeout(() => setActivePraise(null), 2000);

    // Create heart/sparkle effect at click position
    const clickId = Date.now();
    setClicks(prev => [...prev, { id: clickId, x, y }]);
    setTimeout(() => {
      setClicks(prev => prev.filter(c => c.id !== clickId));
    }, 1000);
  };

  return (
    <div className="relative w-full h-[60vh] overflow-visible">
      <AnimatePresence>
        {items.map((item) => (
          <motion.button
            key={item.id}
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ 
              scale: 1, 
              rotate: 0, 
              opacity: 1,
              y: [0, -15, 0],
              x: [0, 5, -5, 0]
            }}
            exit={{ scale: 1.5, opacity: 0, filter: 'blur(10px)' }}
            transition={{ 
              opacity: { duration: 0.5 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            onClick={(e) => handleSweetClick(item.id, e.clientX, e.clientY)}
            className="absolute text-5xl cursor-pointer hover:scale-110 active:scale-95 transition-transform drop-shadow-lg z-10"
            style={{ 
              left: `${item.x}%`, 
              top: `${item.y}%`,
              filter: 'drop-shadow(0px 4px 8px rgba(255, 105, 180, 0.4))'
            }}
          >
            {item.sweet.emoji}
          </motion.button>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {activePraise && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
          >
            <div className="glass-card px-8 py-4 bg-white/60 text-rose-pink font-cursive text-4xl whitespace-nowrap glow-pink text-center italic">
              {activePraise}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ opacity: 1, scale: 0.5 }}
            animate={{ opacity: 0, scale: 2, y: -50 }}
            exit={{ opacity: 0 }}
            className="fixed z-50 pointer-events-none"
            style={{ left: click.x, top: click.y }}
          >
            <div className="flex gap-2">
              <Heart fill="#ffb7c5" className="text-pink-200" size={24} />
              <Sparkles className="text-yellow-400" size={32} />
              <Heart fill="#ffb7c5" className="text-pink-200" size={20} />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
