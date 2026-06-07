import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300); // Small buffer for visual polish
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white select-none">
      <div className="w-64 flex flex-col items-center text-center space-y-6">
        
        {/* Pulsing branding letters */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.05, 1], opacity: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"
        >
          RP
          <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl scale-150 animate-pulse" />
        </motion.div>

        {/* Small greeting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.2 }}
          className="text-xs uppercase tracking-widest text-slate-400 font-semibold"
        >
          Setting up Workspace
        </motion.div>

        {/* Custom Progress bar container */}
        <div className="w-full h-[3px] bg-slate-800 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress percent label */}
        <div className="text-[10px] text-slate-500 font-mono">
          {Math.floor(progress)}%
        </div>

      </div>
    </div>
  );
}
