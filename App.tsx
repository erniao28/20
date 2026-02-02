
import React, { useState } from 'react';
import { GameState, Player, ForbiddenWord } from './types';
import { FORBIDDEN_WORDS } from './constants';
import SetupScreen from './components/SetupScreen';
import ForbiddenWordCard from './components/ForbiddenWordCard';
import ScoreBoard from './components/ScoreBoard';
import PunishmentModal from './components/PunishmentModal';
import TransitionOverlay from './components/TransitionOverlay';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: '尼克', score: 0, type: 'FOX' },
    { id: 2, name: '朱迪', score: 0, type: 'BUNNY' },
  ]);
  const [sessionWord, setSessionWord] = useState<ForbiddenWord>(FORBIDDEN_WORDS[0]);
  const [showPunishment, setShowPunishment] = useState(false);

  const handleStartGame = (names: string[], extraWords: ForbiddenWord[]) => {
    // Combine word banks
    const fullPool = [...FORBIDDEN_WORDS, ...extraWords];
    
    // Pick a random word for this SPECIFIC session
    const randomWord = fullPool[Math.floor(Math.random() * fullPool.length)];
    setSessionWord(randomWord);

    setPlayers(prev => [
      { ...prev[0], name: names[0] || '尼克', score: 0 },
      { ...prev[1], name: names[1] || '朱迪', score: 0 },
    ]);
    
    setGameState(GameState.TRANSITION);
  };

  const handleUpdateScore = (id: number, delta: number) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, score: Math.max(0, p.score + delta) } : p));
  };

  const handleEndGame = () => {
    setShowPunishment(true);
  };

  const loser = players[0].score > players[1].score ? players[0] : players[1].score > players[0].score ? players[1] : null;

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 selection:bg-indigo-100">
      {/* Decorative patterns */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[10%] left-[5%] text-6xl opacity-5 animate-pulse rotate-12">🚔</div>
        <div className="absolute bottom-[15%] right-[8%] text-6xl opacity-5 animate-pulse rotate-[-15deg]">🍩</div>
        <div className="absolute top-[40%] right-[3%] text-5xl opacity-5 animate-bounce">🥕</div>
        <div className="absolute bottom-[20%] left-[2%] text-7xl opacity-5 animate-bounce">🐾</div>
      </div>

      {/* Header */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-indigo-950 rounded-[20px] flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-indigo-200 border-4 border-white">
            禁
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">言灵档案</h1>
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest leading-none">Secret Zootopia Protocol</p>
          </div>
        </div>
        
        {gameState === GameState.PLAYING && (
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (confirm('确认结束此次对局吗？')) handleEndGame();
              }}
              className="px-8 py-3 rounded-2xl bg-slate-900 text-white font-black hover:bg-black transition-all shadow-lg active:scale-95"
            >
              对局结算
            </button>
          </div>
        )}
      </div>

      {gameState === GameState.SETUP && (
        <SetupScreen onStart={handleStartGame} defaultWords={FORBIDDEN_WORDS} />
      )}

      {gameState === GameState.TRANSITION && (
        <TransitionOverlay 
          word={sessionWord.char} 
          onComplete={() => setGameState(GameState.PLAYING)} 
        />
      )}

      {gameState === GameState.PLAYING && (
        <div className="w-full max-w-6xl space-y-10">
          {/* Battle Status Bar */}
          <div className="bg-white rounded-full p-2 shadow-lg border-4 border-slate-100 flex items-center relative h-16">
            <div 
              className="h-full rounded-full transition-all duration-1000 bg-orange-500 flex items-center justify-start px-4 overflow-hidden"
              style={{ width: `${50 + (players[1].score - players[0].score) * 5}%` }}
            >
              <span className="text-white font-black whitespace-nowrap">狐尼克领地</span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white px-4 py-1 rounded-full border-2 border-slate-200 font-black text-slate-800 shadow-sm">VS</div>
            </div>
            <div className="ml-auto px-4 font-black text-blue-500">朱迪防线</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Player 1: Nick */}
            <div className="lg:col-span-3">
              <ScoreBoard
                player={players[0]}
                onUpdateScore={handleUpdateScore}
              />
            </div>

            {/* Main Word Card (Center) */}
            <div className="lg:col-span-6">
              <ForbiddenWordCard word={sessionWord} />
            </div>

            {/* Player 2: Judy */}
            <div className="lg:col-span-3">
              <ScoreBoard
                player={players[1]}
                onUpdateScore={handleUpdateScore}
              />
            </div>
          </div>
        </div>
      )}

      {showPunishment && (
        <PunishmentModal
          loserName={loser?.name || '难分伯仲！'}
          onClose={() => {
            setShowPunishment(false);
            setGameState(GameState.SETUP);
          }}
        />
      )}

      {/* Footer */}
      <footer className="mt-auto py-12 flex flex-col items-center gap-2">
        <div className="h-[2px] w-20 bg-slate-200 rounded-full mb-2" />
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em]">
          ZPD Intelligence Bureau • 2024
        </p>
      </footer>
    </div>
  );
};

export default App;
