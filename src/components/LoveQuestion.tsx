import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Frown } from 'lucide-react';

interface LoveQuestionProps {
  onYes: () => void;
}

export const LoveQuestion = ({ onYes }: LoveQuestionProps) => {
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [isYesClicked, setIsYesClicked] = useState(false);

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    const newScale = Math.max(0.2, 1 - noCount * 0.15);
    
    setNoCount(prev => prev + 1);
    setYesScale(prev => Math.min(3, prev + 0.3));
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px) scale(${newScale})`,
      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      opacity: newScale < 0.3 ? 0 : 1,
      pointerEvents: newScale < 0.3 ? 'none' : 'auto'
    });
  };

  const handleYes = () => {
    setIsYesClicked(true);
    onYes();
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[400px]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="glass-card p-10 max-w-sm w-full text-center flex flex-col gap-8 relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 opacity-20">
          <Heart size={150} fill="#ffb7c5" className="text-pink-100" />
        </div>

        <h3 className="text-3xl font-medium text-rose-pink glow-pink italic">
          do you love me :3?
        </h3>

        <div className="flex flex-col gap-4 items-center justify-center relative min-h-[120px]">
          <motion.button
            style={{ scale: yesScale }}
            whileHover={{ scale: yesScale + 0.1 }}
            whileTap={{ scale: yesScale - 0.1 }}
            onClick={handleYes}
            className="bg-white border-2 border-blush-pink text-rose-pink px-8 py-4 rounded-full font-bold shadow-lg shadow-pink-100 hover:bg-soft-pink transition-all z-20"
          >
            YES DADDY <br />
            <span className="text-xl">(„• ֊ •„)</span>
          </motion.button>

          {noCount < 6 && (
            <motion.button
              style={noButtonStyle}
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              className="absolute -bottom-8 text-pink-400 text-sm hover:text-pink-600 underline underline-offset-4 decoration-pink-200"
            >
              NOO I DON’T LOVE YOU DADDY:((
            </motion.button>
          )}

           <AnimatePresence>
            {noCount > 0 && noCount < 6 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -bottom-16 text-pink-400/80 text-xs flex items-center justify-center gap-1"
              >
                  <Frown size={14} /> 
                  {noCount === 1 && "why not...?"}
                  {noCount === 2 && "pls say yes"}
                  {noCount === 3 && "you're breaking my heart"}
                  {noCount === 4 && "i'm gonna cry"}
                  {noCount === 5 && "fine, you have to!"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <AnimatePresence>
        {isYesClicked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-white/70 backdrop-blur-sm z-[100] flex flex-col items-center justify-center p-6 text-center"
          >
             <motion.div 
               initial={{ scale: 0.8, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               className="glass-card bg-white/90 p-12 max-w-md relative overflow-hidden"
             >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-pink-100/30 blur-2xl z-0"
                />
                
                <Heart size={64} fill="#ff69b4" className="mx-auto mb-6 text-rose-pink breathing relative z-10" />
                
                <h2 className="text-4xl font-cursive text-rose-pink mb-4 tracking-wide relative z-10">
                  aww such a good girl i love you too
                </h2>
                
                <p className="text-rose-pink/70 italic text-lg relative z-10 mt-4">
                  (scroll down for more baby...)
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsYesClicked(false)}
                  className="mt-8 bg-rose-pink text-white px-6 py-2 rounded-full font-bold shadow-md shadow-pink-200 relative z-10"
                >
                  Okay ♡
                </motion.button>
             </motion.div>

             {[...Array(25)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{ 
                    x: Math.random() * 1000 - 500, 
                    y: Math.random() * 1000 - 500, 
                    opacity: 0,
                    scale: Math.random() * 2 + 1
                  }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute pointer-events-none"
                >
                  <Heart fill="#ff69b4" className="text-pink-200" size={24 + Math.random() * 24} />
                </motion.div>
             ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
