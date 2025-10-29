import { useState } from 'react';
import { useHeistGame } from './hooks/useHeistGame';
import { SplashScreen } from './components/SplashScreen';
import { HeistPlanning } from './components/HeistPlanning';
import { HeistExecution } from './components/HeistExecution';
import { HeistResults } from './components/HeistResults';

export const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { gameState, username, loading } = useHeistGame();

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onEnterGame={() => setShowSplash(false)} />;
  }

  // Show loading state while game data loads
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-900 via-black to-gray-900">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">🕵️</div>
          <div className="text-white text-xl">Planning the perfect heist...</div>
          <div className="text-gray-400 text-sm mt-2">Loading game state...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-sm border-b border-red-500/30 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏴‍☠️</span>
            <div>
              <h1 className="text-2xl font-bold text-red-400">The Great Reddit Heist</h1>
              <p className="text-gray-300 text-sm">
                {username ? `Welcome to the crew, ${username}` : 'Anonymous Mastermind'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Phase:</div>
            <div className="text-lg font-bold capitalize text-red-400">
              {gameState?.phase || 'Loading'}
            </div>
          </div>
        </div>
      </div>

      {/* Game Content */}
      <div className="max-w-4xl mx-auto p-4">
        {gameState?.phase === 'planning' && <HeistPlanning />}
        {gameState?.phase === 'voting' && <HeistPlanning />}
        {gameState?.phase === 'execution' && <HeistExecution />}
        {gameState?.phase === 'results' && <HeistResults />}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-sm pb-4">
        <p>🎭 Every great heist needs a great crew 🎭</p>
      </div>
    </div>
  );
};
