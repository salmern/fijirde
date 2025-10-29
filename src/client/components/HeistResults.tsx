import { useHeistGame } from '../hooks/useHeistGame';

export const HeistResults = () => {
  const { gameState } = useHeistGame();

  if (!gameState) return null;

  const successEvents = gameState.events.filter((e) => e.type === 'success').length;
  const failureEvents = gameState.events.filter((e) => e.type === 'failure').length;
  const complications = gameState.events.filter((e) => e.type === 'complication').length;
  const twists = gameState.events.filter((e) => e.type === 'twist').length;

  // Calculate heist outcome based on events
  const totalEvents = successEvents + failureEvents + complications;
  const successRate = totalEvents > 0 ? (successEvents / totalEvents) * 100 : 0;

  let outcome: 'legendary' | 'success' | 'partial' | 'failure' | 'disaster';
  let outcomeIcon: string;
  let outcomeColor: string;
  let outcomeMessage: string;

  if (successRate >= 80) {
    outcome = 'legendary';
    outcomeIcon = '🏆';
    outcomeColor = 'text-yellow-400';
    outcomeMessage = 'LEGENDARY SUCCESS! The crew pulled off the impossible!';
  } else if (successRate >= 60) {
    outcome = 'success';
    outcomeIcon = '✅';
    outcomeColor = 'text-green-400';
    outcomeMessage = 'SUCCESS! The heist went according to plan!';
  } else if (successRate >= 40) {
    outcome = 'partial';
    outcomeIcon = '⚠️';
    outcomeColor = 'text-yellow-400';
    outcomeMessage = 'PARTIAL SUCCESS! Got away with something, but not everything...';
  } else if (successRate >= 20) {
    outcome = 'failure';
    outcomeIcon = '❌';
    outcomeColor = 'text-red-400';
    outcomeMessage = 'FAILURE! The crew barely escaped!';
  } else {
    outcome = 'disaster';
    outcomeIcon = '💥';
    outcomeColor = 'text-red-600';
    outcomeMessage = 'TOTAL DISASTER! Everything that could go wrong, did!';
  }

  const getRandomMeme = () => {
    const memes = [
      'This heist will go down in Reddit history! 📚',
      "The crew's story is already becoming a copypasta! 📝",
      "Someone's definitely making a meme about this! 🎭",
      'This belongs in r/madlads! 😎',
      'Plot twist: The real treasure was the friends we made along the way! 💎',
      'Breaking: Local Redditors attempt impossible heist, results will shock you! 📰',
      "This crew's coordination was better than most group projects! 🎓",
      'The getaway driver was probably using Google Maps! 🗺️',
    ];
    return memes[Math.floor(Math.random() * memes.length)];
  };

  return (
    <div className="space-y-6">
      {/* Main Result */}
      <div
        className={`bg-black/50 border-2 rounded-lg p-8 text-center ${
          outcome === 'legendary'
            ? 'border-yellow-500/50'
            : outcome === 'success'
              ? 'border-green-500/50'
              : outcome === 'partial'
                ? 'border-yellow-500/50'
                : outcome === 'failure'
                  ? 'border-red-500/50'
                  : 'border-red-600/50'
        }`}
      >
        <div className="text-8xl mb-4">{outcomeIcon}</div>
        <h2 className={`text-3xl font-bold mb-2 ${outcomeColor}`}>{outcomeMessage}</h2>
        <p className="text-gray-300 text-lg">
          Target: <strong>{gameState.currentHeist?.name}</strong>
        </p>
        <div className="mt-4 text-sm text-gray-400">{getRandomMeme()}</div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Summary */}
        <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
          <h3 className="text-lg font-bold text-blue-400 mb-4">📊 Heist Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span>✅</span>
                <span>Successful Actions</span>
              </span>
              <span className="text-green-400 font-bold">{successEvents}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span>⚠️</span>
                <span>Complications</span>
              </span>
              <span className="text-yellow-400 font-bold">{complications}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span>❌</span>
                <span>Failures</span>
              </span>
              <span className="text-red-400 font-bold">{failureEvents}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span>🌪️</span>
                <span>Plot Twists</span>
              </span>
              <span className="text-purple-400 font-bold">{twists}</span>
            </div>
            <div className="border-t border-gray-700 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold">Success Rate</span>
                <span className={`font-bold ${outcomeColor}`}>{successRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Crew Performance */}
        <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
          <h3 className="text-lg font-bold text-green-400 mb-4">👥 Crew Hall of Fame</h3>
          <div className="space-y-3">
            {gameState.playerRoles.map((player, index) => (
              <div
                key={player.username}
                className="flex items-center gap-3 bg-black/30 rounded p-3"
              >
                <span className="text-2xl">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                </span>
                <div className="flex-1">
                  <div className="font-bold text-sm">{player.username}</div>
                  <div className="text-xs text-gray-400 capitalize">
                    {player.role.replace('-', ' ')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">MVP</div>
                  <div className="text-sm font-bold text-yellow-400">
                    {player.role === 'mastermind' && '🧠'}
                    {player.role === 'hacker' && '💻'}
                    {player.role === 'distraction' && '🎭'}
                    {player.role === 'getaway' && '🚗'}
                    {player.role === 'inside-person' && '🕴️'}
                    {player.role === 'lookout' && '👁️'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Event Timeline */}
      <div className="bg-black/50 border border-gray-600 rounded-lg p-6">
        <h3 className="text-lg font-bold text-purple-400 mb-4">📜 Heist Chronicle</h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {gameState.events
            .sort((a, b) => a.timestamp - b.timestamp)
            .map((event, index) => (
              <div key={event.id} className="flex items-start gap-3 text-sm">
                <span className="text-gray-500 min-w-[2rem]">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="text-lg">
                  {event.type === 'success' && '✅'}
                  {event.type === 'failure' && '❌'}
                  {event.type === 'complication' && '⚠️'}
                  {event.type === 'twist' && '🌪️'}
                </span>
                <div className="flex-1">
                  <span className="text-gray-300">{event.message}</span>
                  {event.aiGenerated && (
                    <span className="ml-2 text-xs bg-purple-900/50 text-purple-300 px-1 py-0.5 rounded">
                      AI
                    </span>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Share Results */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
          <h3 className="text-lg font-bold text-purple-400 mb-2">📱 Share Your Heist</h3>
          <p className="text-gray-300 text-sm mb-4">
            This legendary heist deserves to be shared with the Reddit community!
          </p>
          <div className="flex justify-center gap-3">
            <button className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded font-bold transition-colors">
              📸 Screenshot Results
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold transition-colors">
              🔗 Share Story
            </button>
          </div>
        </div>
      </div>

      {/* Play Again */}
      <div className="text-center">
        <button
          onClick={async () => {
            try {
              const res = await fetch('/api/reset-game', { method: 'POST' });
              if (res.ok) {
                window.location.reload();
              }
            } catch (error) {
              console.error('Failed to reset game:', error);
              // Fallback to just reload
              window.location.reload();
            }
          }}
          className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 px-8 py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
        >
          🎯 Plan Another Heist
        </button>
        <p className="text-sm text-gray-400 mt-2">Ready for the next impossible mission?</p>
      </div>
    </div>
  );
};
