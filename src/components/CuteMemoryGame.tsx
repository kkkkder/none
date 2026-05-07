import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

const CARDS = ['🎀', '🧸', '🍓', '💌', '🌸', '🍰'];
const DECK = [...CARDS, ...CARDS].sort(() => Math.random() - 0.5);

export const CuteMemoryGame = () => {
  const [cards, setCards] = useState(DECK.map((emoji, idx) => ({ id: idx, emoji, isFlipped: false, isMatched: false })));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [winMessage, setWinMessage] = useState(false);

  const handleCardClick = (index: number) => {
    if (isLocked) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);

    if (newFlippedIndices.length === 2) {
      setIsLocked(true);
      const [firstIndex, secondIndex] = newFlippedIndices;

      if (newCards[firstIndex].emoji === newCards[secondIndex].emoji) {
        setTimeout(() => {
          newCards[firstIndex].isMatched = true;
          newCards[secondIndex].isMatched = true;
          setCards([...newCards]);
          setFlippedIndices([]);
          setIsLocked(false);
          
          if (newCards.every(c => c.isMatched)) {
            setWinMessage(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          newCards[firstIndex].isFlipped = false;
          newCards[secondIndex].isFlipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[500px]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass-card p-8 max-w-md w-full relative z-20 shadow-pink-200/40"
      >
        <h3 className="text-2xl font-serif italic text-rose-pink text-center mb-6">
          match the cute things ♡
        </h3>
        
        <div className="grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <motion.button
              key={card.id}
              whileHover={!card.isFlipped && !card.isMatched ? { scale: 1.05 } : {}}
              whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
              onClick={() => handleCardClick(idx)}
              className="aspect-square relative flex items-center justify-center rounded-2xl cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                className="absolute inset-0 w-full h-full rounded-2xl flex items-center justify-center bg-white border border-pink-100 shadow-sm shadow-pink-200"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <Heart className="text-pink-100" fill="#ffe4e1" size={24} />
              </motion.div>

              <motion.div
                initial={false}
                animate={{ rotateY: card.isFlipped || card.isMatched ? 0 : -180 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                className="absolute inset-0 w-full h-full rounded-2xl flex items-center justify-center bg-white border border-pink-200 shadow-md shadow-pink-200/50 text-3xl"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {card.emoji}
                {card.isMatched && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-0 rounded-2xl bg-white/40 flex items-center justify-center backdrop-blur-[1px]"
                    >
                        <Heart className="text-rose-pink opacity-80" fill="#ff69b4" size={20} />
                    </motion.div>
                )}
              </motion.div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {winMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-[2.5rem] flex flex-col items-center justify-center text-center p-6"
            >
              <span className="text-5xl mb-4">🎀</span>
              <p className="text-2xl font-cursive text-rose-pink italic">
                so smart and cute!
              </p>
              <Heart fill="#ffb7c5" className="text-pink-200 mt-4 breathing" size={32} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
