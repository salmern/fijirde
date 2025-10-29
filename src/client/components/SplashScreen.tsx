import { useState } from 'react';

interface SplashScreenProps {
  onEnterGame: () => void;
}

export const SplashScreen = ({ onEnterGame }: SplashScreenProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleEnterGame = () => {
    setIsAnimating(true);
    // Add a slight delay for the animation effect
    setTimeout(() => {
      onEnterGame();
    }, 500);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-red-900 via-black to-gray-900 text-white flex items-center justify-center transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
      <div className="text-center max-w-2xl mx-auto px-6">
        {/* Main Logo/Title */}
        <div className="mb-8 animate-pulse">
          <div className="text-8xl mb-4">🏴‍☠️</div>
          <h1 className="text-5xl md:text-6xl font-bold text-red-400 mb-2 tracking-tight">
            The Great
          </h1>
          <h1 className="text-5xl md:text-6xl font-bold text-red-400 mb-4 tracking-tight">
            Reddit Heist
          </h1>
        </div>

        {/* Tagline */}
        <div className="mb-8">
          <p className="text-xl md:text-2xl text-gray-300 mb-2 font-medium">
            🎭 Assemble Your Crew 🎭
          </p>
          <p className="text-lg text-gray-400 max-w-lg mx-auto leading-relaxed">
            Plan the ultimate heist with your Reddit crew! Vote on targets, claim your role, and watch AI-generated chaos unfold in real-time.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-sm">
          <div className="bg-black/30 backdrop-blur-sm border border-red-500/20 rounded-lg p-4">
            <div className="text-2xl mb-2">🤝</div>
            <div className="text-red-400 font-semibold mb-1">Multiplayer</div>
            <div className="text-gray-400">Team up with other Reddit users</div>
          </div>
          <div className="bg-black/30 backdrop-blur-sm border border-red-500/20 rounded-lg p-4">
            <div className="text-2xl mb-2">🤖</div>
            <div className="text-red-400 font-semibold mb-1">AI Events</div>
            <div className="text-gray-400">Dynamic story generation</div>
          </div>
          <div className="bg-black/30 backdrop-blur-sm border border-red-500/20 rounded-lg p-4">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-red-400 font-semibold mb-1">Real-Time</div>
            <div className="text-gray-400">Live heist execution</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-4">
          <button
            onClick={handleEnterGame}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 border border-red-500/30"
          >
            🚨 JOIN THE HEIST 🚨
          </button>
          
          <div className="text-gray-500 text-sm">
            <p>🎯 Choose your role • 🗳️ Vote on targets • 💰 Execute the perfect crime</p>
          </div>
        </div>

        {/* Role Preview */}
        <div className="mt-8 pt-6 border-t border-red-500/20">
          <p className="text-gray-400 text-sm mb-3">Choose from 6 specialized roles:</p>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">🧠 Mastermind</span>
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">💻 Hacker</span>
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">🎭 Distraction</span>
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">🚗 Getaway</span>
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">🕴️ Inside Person</span>
            <span className="bg-black/20 px-3 py-1 rounded-full border border-red-500/20">👁️ Lookout</span>
          </div>
        </div>
      </div>
    </div>
  );
};
