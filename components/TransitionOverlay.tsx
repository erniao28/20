
import React, { useEffect, useState } from 'react';

interface Props {
  onComplete: () => void;
  word: string;
}

const TransitionOverlay: React.FC<Props> = ({ onComplete, word }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),  // Show "Analyzing Case..."
      setTimeout(() => setPhase(2), 2000), // Show "Mystery Reveal"
      setTimeout(() => setPhase(3), 3500), // The word glows
      setTimeout(() => onComplete(), 5500) // End
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#0c1425] flex items-center justify-center overflow-hidden">
      {/* Background Particles (Mystic Dust) */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-indigo-400 animate-pulse"
            style={{
              width: Math.random() * 10 + 5 + 'px',
              height: Math.random() * 10 + 5 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's'
            }}
          />
        ))}
      </div>

      <div className="relative text-center z-10 p-6">
        {phase === 1 && (
          <div className="animate-bounce">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-black text-indigo-300 tracking-[0.2em] uppercase">
              ZPD 绝密档案正在开启...
            </h2>
          </div>
        )}

        {phase === 2 && (
          <div className="animate-pulse">
            <div className="text-6xl mb-4">📜</div>
            <h2 className="text-3xl font-black text-amber-400 tracking-widest drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">
              今日命数·言灵封印
            </h2>
          </div>
        )}

        {phase >= 3 && (
          <div className="animate-in fade-in zoom-in duration-1000">
            <p className="text-indigo-200 text-sm mb-4 tracking-widest">⚠️ 极度危险禁语 ⚠️</p>
            <div className="relative inline-block">
               {/* Glowing Halo */}
               <div className="absolute -inset-8 bg-amber-500/20 blur-3xl rounded-full animate-pulse" />
               <h1 className="text-[12rem] font-black text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] relative">
                {word}
              </h1>
            </div>
            <p className="mt-8 text-indigo-300 font-bold animate-pulse">命运齿轮已开启，请谨言慎行</p>
          </div>
        )}
      </div>

      {/* ZPD Stamp Overlay */}
      <div className="absolute top-10 right-10 rotate-12 opacity-20">
        <div className="border-8 border-rose-500 text-rose-500 p-4 text-4xl font-black rounded-3xl">
          TOP SECRET
        </div>
      </div>
    </div>
  );
};

export default TransitionOverlay;
