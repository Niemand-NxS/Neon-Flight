import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, TouchpadIcon } from 'lucide-react';

interface ControlHintOverlayProps {
  gameState: string;
  isCountdown: boolean;
}

export default function ControlHintOverlay({ gameState, isCountdown }: ControlHintOverlayProps) {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (gameState !== 'playing' || isCountdown) {
      setShowHint(false);
      return;
    }

    let hasInteracted = false;

    // Timer to trigger hint if no input given after 1.8 seconds
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        setShowHint(true);
      }
    }, 1800);

    const handleInput = () => {
      hasInteracted = true;
      setShowHint(false);
    };

    // Listen for steering keys or touch inputs
    window.addEventListener('keydown', handleInput);
    window.addEventListener('touchstart', handleInput, { passive: true });
    window.addEventListener('pointerdown', handleInput, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleInput);
      window.removeEventListener('touchstart', handleInput);
      window.removeEventListener('pointerdown', handleInput);
    };
  }, [gameState, isCountdown]);

  if (gameState !== 'playing' || isCountdown) {
    return null;
  }

  const isMobile =
    typeof window !== 'undefined' &&
    ('ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));

  return (
    <AnimatePresence>
      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-12 inset-x-0 z-30 flex justify-center pointer-events-none px-4"
        >
          <div className="bg-black/80 backdrop-blur-md border border-[#00ffcc]/40 px-4 py-2.5 rounded-2xl shadow-[0_0_20px_rgba(0,255,204,0.25)] flex items-center space-x-2.5 max-w-sm sm:max-w-md text-center">
            <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-ping shrink-0" />
            <span className="font-orbitron font-bold text-xs sm:text-sm text-white tracking-wide">
              {isMobile
                ? 'Tippe links oder rechts auf den Bildschirm zum Steuern'
                : 'Verwende Pfeiltasten (← / →) oder A / D zum Steuern'}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
