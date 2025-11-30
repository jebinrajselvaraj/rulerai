import React, { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

export const DashboardLoader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING SYSTEM...');

  const steps = [
    { pct: 20, text: 'CONNECTING TO NEURAL NET...' },
    { pct: 45, text: 'LOADING GAMING ASSETS...' },
    { pct: 70, text: 'CALIBRATING DESIGN ENGINES...' },
    { pct: 90, text: 'ESTABLISHING SECURE UPLINK...' },
    { pct: 100, text: 'SYSTEM READY.' }
  ];

  useEffect(() => {
    let currentStep = 0;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        
        // Easing function for smooth progress
        const increment = Math.random() * 2 + 0.5;
        const next = Math.min(prev + increment, 100);

        if (currentStep < steps.length && next >= steps[currentStep].pct) {
          setStatus(steps[currentStep].text);
          currentStep++;
        }
        
        return next;
      });
    }, 50); // 50ms * 100 steps approx 5s, adjusted by increment

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] w-full max-w-2xl mx-auto p-8">
      {/* Hexagon Spinner */}
      <div className="relative w-24 h-24 mb-12">
        <div className="absolute inset-0 border-4 border-dark-700/50 hexagon rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-neon-blue border-r-transparent border-b-neon-purple border-l-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-4 border-t-transparent border-r-neon-green border-b-transparent border-l-neon-pink rounded-full animate-spin-reverse opacity-70"></div>
      </div>

      <div className="w-full space-y-4">
        <div className="flex justify-between font-mono text-xs text-neon-blue tracking-widest">
          <span>{status}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-2 bg-dark-800 rounded-full overflow-hidden border border-white/10 relative">
          <div 
            className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink transition-all duration-100 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_white]"></div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 w-full opacity-50">
        <div className="h-1 bg-neon-blue/20 rounded animate-pulse"></div>
        <div className="h-1 bg-neon-purple/20 rounded animate-pulse delay-75"></div>
        <div className="h-1 bg-neon-green/20 rounded animate-pulse delay-150"></div>
      </div>
    </div>
  );
};