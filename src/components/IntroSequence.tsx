import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Rocket } from 'lucide-react';
import { gameAudio } from '../lib/audio';

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [phase, setPhase] = useState<'studio' | 'gameTitle'>('studio');

  useEffect(() => {
    // Play subtle audio cue if ready
    try {
      gameAudio.playNearMiss();
    } catch {
      // Audio context might require interaction
    }

    // Phase timing:
    // 0s - 1.3s: Studio logo (NxS-STUDIOS)
    // 1.3s - 2.8s: Game Title (NEON FLIGHT)
    // 2.8s: Complete & enter menu
    const studioTimer = setTimeout(() => {
      setPhase('gameTitle');
      try {
        gameAudio.playCountdownBeep(true);
      } catch {
        // Ignore
      }
    }, 1300);

    const endTimer = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(studioTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      onClick={onComplete}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05050d] cursor-pointer select-none overflow-hidden"
    >
      {/* Background Radial Glow & Grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,204,0.12)_0%,transparent_75%)] pointer-events-none" />
      
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,255,204,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,204,0.15) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      <AnimatePresence mode="wait">
        {phase === 'studio' ? (
          <motion.div
            key="studio-logo"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center text-center px-4"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-16 h-0.5 bg-[#ff007f] mb-4 shadow-[0_0_10px_#ff007f]"
            />

            <span className="font-orbitron text-[10px] sm:text-xs font-bold tracking-[0.4em] text-[#00ffcc] uppercase mb-1.5 opacity-80">
              PRESENTED BY
            </span>

            <h1 className="font-orbitron font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-[0.2em] uppercase drop-shadow-[0_0_25px_rgba(255,0,127,0.7)]">
              <span className="text-[#ff007f]">NxS</span>-STUDIOS
            </h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-24 h-0.5 bg-[#00ffcc] mt-4 shadow-[0_0_10px_#00ffcc]"
            />
          </motion.div>
        ) : (
          <motion.div
            key="title-logo"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-1.5 text-[10px] sm:text-xs font-orbitron font-bold text-[#ff007f] tracking-[0.3em] uppercase mb-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00ffcc] animate-spin" />
              <span>NxS-STUDIOS</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.18em] font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] via-[#ffffff] to-[#ff007f] drop-shadow-[0_0_35px_rgba(0,255,204,0.5)] uppercase">
              NEON FLIGHT
            </h1>

            <p className="text-[10px] sm:text-xs tracking-[0.35em] text-white/70 font-orbitron font-semibold uppercase mt-2">
              Endless Sci-Fi Orbit Arcade
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip indicator */}
      <div className="absolute bottom-5 inset-x-0 text-center pointer-events-none">
        <span className="text-[9px] sm:text-[10px] font-orbitron tracking-[0.2em] text-white/30 uppercase animate-pulse">
          [ TIPPE ZUM ÜBERSPRINGEN ]
        </span>
      </div>
    </motion.div>
  );
}
