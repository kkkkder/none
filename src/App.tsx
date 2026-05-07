import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';
import { BackgroundDecor } from './components/BackgroundDecor';
import { InteractiveSweets } from './components/InteractiveSweets';
import { LoveQuestion } from './components/LoveQuestion';
import { CuteMemoryGame } from './components/CuteMemoryGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [showFinalPraise, setShowFinalPraise] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const fullText = "I love you so much my sweet girl damla you are so incredibly cute and pretty and perfect to me in every single way and I love everything about you make my heart melt I know I keep making you sad and upset and it makes me sad because all I want is to make you feel happy and loved and safe but please know that I love you so deeply and I am trying every single day with all my heart to become a better man for you my sweet doll every time I look at you my breath catches and I cannot stop smiling haha because you really are the prettiest girl in the whole world to me the most beautiful and precious one I have ever seen and I love you more than anything else in this life more than words can ever say with everything I have inside me forever";

  useEffect(() => {
    // Split text into meaningful chunks for step-by-step reveal
    setParagraphs(fullText.split(' and ').map((chunk, i) => i === 0 ? chunk : `and ${chunk}`));
  }, []);

  const handleFinalEffect = () => {
    const explosion = document.createElement('div');
    explosion.className = 'fixed inset-0 pointer-events-none z-[200]';
    document.body.appendChild(explosion);
    
    // Simple custom explosion effect logic would go here
    // For now, we'll rely on a state-based trigger in components
    setShowFinalPraise(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 5000);
  };

  return (
    <div className="relative font-serif selection:bg-rose-pink selection:text-white">
      <BackgroundDecor />
      <MusicPlayer />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-rose-pink origin-left z-50 shadow-[0_0_10px_#ff69b4]"
        style={{ scaleX }}
      />

      {/* SECTION 1: INTRO */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-rose-pink blur-3xl opacity-30 rounded-full"
            />
            <Heart size={80} fill="#ffb7c5" className="text-white floating-slow z-10" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-italic font-bold text-rose-pink glow-pink tracking-wide leading-relaxed italic">
            scroll little girl:3
          </h1>
          
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-12 text-pink-300"
          >
            <ChevronDown size={32} strokeWidth={3} />
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: CUTE INTERACTIONS */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center space-y-12 py-20 overflow-hidden">
         <div className="max-w-xs text-center">
            <p className="text-rose-pink font-medium italic opacity-70">
              tap the sweets for surprises...
            </p>
         </div>
         <InteractiveSweets />
      </section>

      {/* SECTION 2.5: MEMORY GAME */}
      <section className="relative min-h-screen flex items-center justify-center py-20">
         <CuteMemoryGame />
      </section>

      {/* SECTION 3: LOVE QUESTION */}
      <section className="relative min-h-screen flex items-center justify-center py-20">
         <LoveQuestion onYes={() => {
            // Can add global state change here if wanted
         }} />
      </section>

      {/* SECTION 4: FINAL REVEAL */}
      <section className="relative min-h-screen flex flex-col items-center justify-start py-24 px-6 gap-12 max-w-2xl mx-auto">
        {/* Image Display */}
        <motion.div
           initial={{ opacity: 0, y: 50, scale: 0.95 }}
           whileInView={{ opacity: 1, y: 0, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: "easeOut" }}
           className="relative group w-full"
        >
          <div className="absolute -inset-4 bg-pink-300/20 blur-2xl rounded-[3rem] group-hover:bg-pink-300/30 transition-all" />
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 rounded-[2.5rem] overflow-hidden border-8 border-white/60 shadow-2xl shadow-pink-200/50 aspect-[4/5] sm:aspect-square"
          >
            <img 
              src="https://files.catbox.moe/xa28tg.jpg" 
              alt="My Sweet Doll"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-200/30 to-transparent pointer-events-none" />
          </motion.div>
          <Sparkles className="absolute -top-4 -right-4 text-pink-400 breathing" size={48} />
          <Heart className="absolute -bottom-6 -left-6 text-pink-300 floating-slow" size={60} fill="#fff0f5" />
        </motion.div>

        {/* Emotional Text Card */}
        <div className="glass-card p-10 mt-8 relative border-pink-100/50 shadow-pink-200/20">
          <div className="flex flex-col gap-6">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium italic"
              >
                {para}
              </motion.p>
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
             <motion.button
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               onClick={handleFinalEffect}
               className="bg-white border-2 border-blush-pink p-6 rounded-full shadow-lg shadow-pink-100 hover:border-rose-pink transition-all flex items-center justify-center group"
             >
                <Heart 
                  size={40} 
                  fill="#ff69b4" 
                  className="text-white group-hover:scale-125 transition-transform" 
                />
             </motion.button>
          </div>
        </div>

        {/* Final Praise Overlay */}
        <AnimatePresence>
          {showFinalPraise && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-pink-100/40 backdrop-blur-sm z-[150] flex items-center justify-center p-6 text-center"
              onClick={() => setShowFinalPraise(false)}
            >
               <motion.div
                 initial={{ scale: 0.8 }}
                 animate={{ scale: 1 }}
                 className="glass-card p-12 max-w-md bg-white/90 border-white"
               >
                 <Heart size={64} fill="#ff69b4" className="mx-auto mb-6 text-rose-pink breathing" />
                 <h2 className="text-4xl font-cursive text-rose-pink mb-4 tracking-wide">
                   I love you forever Damla
                 </h2>
                 <p className="text-rose-pink/70 italic">
                   you are my everything...
                 </p>
               </motion.div>
               
               {/* Sparkle explosion particles */}
               {[...Array(30)].map((_, i) => (
                 <motion.div
                   key={i}
                   initial={{ x: 0, y: 0, opacity: 1 }}
                   animate={{ 
                      x: Math.random() * 1000 - 500, 
                      y: Math.random() * 1000 - 500,
                      opacity: 0,
                      rotate: Math.random() * 360
                   }}
                   transition={{ duration: 2, ease: "easeOut" }}
                   className="absolute pointer-events-none"
                 >
                   <Sparkles className="text-yellow-400" size={Math.random() * 30 + 10} />
                 </motion.div>
               ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}

