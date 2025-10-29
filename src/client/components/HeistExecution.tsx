import { useHeistGame } from '../hooks/useHeistGame';

export const HeistExecution = () => {
  const { gameState } = useHeistGame();

  if (!gameState) return null;

  const sortedEvents = [...gameState.events].sort((a, b) => b.timestamp - a.timestamp);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'complication':
        return '⚠️';
      case 'success':
        return '✅';
      case 'failure':
        return '❌';
      case 'twist':
        return '🌪️';
      default:
        return '📢';
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'complication':
        return 'text-yellow-400 border-yellow-500/30';
      case 'success':
        return 'text-green-400 border-green-500/30';
      case 'failure':
        return 'text-red-400 border-red-500/30';
      case 'twist':
        return 'text-purple-400 border-purple-500/30';
      default:
        return 'text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Heist Status */}
      <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-6 text-center">
        <div className="text-6xl mb-4">🚨</div>
        <h2 className="text-2xl font-bold text-red-400 mb-2">HEIST IN PROGRESS</h2>
        <p className="text-gray-300">
          The crew is executing the plan for: <strong>{gameState.currentHeist?.name}</strong>
        </p>
        <div className="mt-4 text-sm text-gray-400">
          Started{' '}
          {gameState.heistStartedAt
            ? new Date(gameState.heistStartedAt).toLocaleTimeString()
            : 'recently'}
        </div>
      </div>

      {/* Active Crew */}
      <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-400 mb-4">👥 Active Crew Members</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {gameState.playerRoles.map((player) => (
            <div key={player.username} className="bg-black/30 border border-gray-700 rounded p-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {player.role === 'mastermind' && '🧠'}
                  {player.role === 'hacker' && '💻'}
                  {player.role === 'distraction' && '🎭'}
                  {player.role === 'getaway' && '🚗'}
                  {player.role === 'inside-person' && '🕴️'}
                  {player.role === 'lookout' && '👁️'}
                </span>
                <div>
                  <div className="font-bold text-sm">{player.username}</div>
                  <div className="text-xs text-gray-400 capitalize">
                    {player.role.replace('-', ' ')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Event Feed */}
      <div className="bg-black/50 border border-gray-600 rounded-lg p-6">
        <h3 className="text-lg font-bold text-yellow-400 mb-4">📡 Live Event Feed</h3>

        {sortedEvents.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <div className="text-4xl mb-2">⏳</div>
            <p>Waiting for events to unfold...</p>
            <p className="text-sm mt-2">The AI is generating complications and plot twists!</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {sortedEvents.map((event) => (
              <div
                key={event.id}
                className={`border rounded-lg p-4 ${getEventColor(event.type)} bg-black/20`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getEventIcon(event.type)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold capitalize">{event.type}</span>
                      {event.aiGenerated && (
                        <span className="text-xs bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded">
                          AI Generated
                        </span>
                      )}
                      <span className="text-xs text-gray-500 ml-auto">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm">{event.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-400 mb-4">📊 Heist Progress</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Success Events:</span>
            <span className="text-green-400">
              {gameState.events.filter((e) => e.type === 'success').length}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Complications:</span>
            <span className="text-yellow-400">
              {gameState.events.filter((e) => e.type === 'complication').length}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Failures:</span>
            <span className="text-red-400">
              {gameState.events.filter((e) => e.type === 'failure').length}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Plot Twists:</span>
            <span className="text-purple-400">
              {gameState.events.filter((e) => e.type === 'twist').length}
            </span>
          </div>
        </div>
      </div>

      {/* Waiting Message */}
      <div className="text-center text-gray-400">
        <p className="text-sm">🎭 The heist is unfolding in real-time! 🎭</p>
        <p className="text-xs mt-1">
          AI events are being generated based on your crew and target choice
        </p>
      </div>
    </div>
  );
};
