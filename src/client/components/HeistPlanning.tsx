import { useState } from 'react';
import { useHeistGame } from '../hooks/useHeistGame';
import type { HeistRole } from '../../shared/types/api';

const ROLE_EMOJIS: Record<HeistRole, string> = {
  mastermind: '🧠',
  hacker: '💻',
  distraction: '🎭',
  getaway: '🚗',
  'inside-person': '🕴️',
  lookout: '👁️',
};

const ROLE_DESCRIPTIONS: Record<HeistRole, string> = {
  mastermind: 'Plans the entire operation',
  hacker: 'Handles all digital security',
  distraction: 'Creates diversions and chaos',
  getaway: 'Ensures swift escape',
  'inside-person': 'Provides insider knowledge',
  lookout: 'Watches for trouble',
};

export const HeistPlanning = () => {
  const { gameState, username, voteForTarget, claimRole, startHeist } = useHeistGame();
  const [selectedRole, setSelectedRole] = useState<HeistRole | null>(null);
  const [roleJustification, setRoleJustification] = useState('');
  const [showRoleModal, setShowRoleModal] = useState(false);

  if (!gameState) return null;

  const handleVote = (targetId: string) => {
    void voteForTarget(targetId);
  };

  const handleClaimRole = async () => {
    if (!selectedRole || !roleJustification.trim()) {
      alert('Please select a role and provide a justification');
      return;
    }

    console.log(`Attempting to claim role: ${selectedRole}`);
    const result = await claimRole(selectedRole, roleJustification);
    console.log('Claim role result:', result);
    
    if (result?.success) {
      setShowRoleModal(false);
      setRoleJustification('');
      setSelectedRole(null);
    } else {
      alert(result?.message || 'Failed to join crew. Please try again.');
    }
  };

  const userRole = gameState.playerRoles.find((p) => p.username === username);
  const canStartHeist = gameState.playerRoles.length >= 1 && gameState.currentHeist;

  return (
    <div className="space-y-6">
      {/* Current Heist Target */}
      {gameState.currentHeist && (
        <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-6">
          <h2 className="text-xl font-bold text-red-400 mb-2">🎯 Selected Target</h2>
          <div className="bg-black/30 rounded p-4">
            <h3 className="text-lg font-bold">{gameState.currentHeist.name}</h3>
            <p className="text-gray-300">{gameState.currentHeist.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-400">Difficulty:</span>
              <div className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={
                      i < gameState.currentHeist!.difficulty ? 'text-red-400' : 'text-gray-600'
                    }
                  >
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Available Targets */}
      {!gameState.currentHeist && (
        <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
          <h2 className="text-xl font-bold text-yellow-400 mb-4">🎯 Choose Your Target</h2>
          <div className="grid gap-4">
            {gameState.availableTargets.map((target) => (
              <div
                key={target.id}
                className="bg-black/30 border border-gray-700 rounded p-4 hover:border-red-500/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{target.name}</h3>
                  <button
                    onClick={() => handleVote(target.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm font-bold transition-colors"
                  >
                    Vote ({target.votes})
                  </button>
                </div>
                <p className="text-gray-300 mb-2">{target.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">Difficulty:</span>
                  <div className="flex">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={i < target.difficulty ? 'text-red-400' : 'text-gray-600'}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Crew Assembly */}
      <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-blue-400">👥 Assemble Your Crew</h2>
          {!userRole && (
            <button
              onClick={() => {
                console.log('Join the Crew clicked, username:', username);
                if (!username || username === 'anonymous') {
                  // For development testing, allow anonymous users with a random name
                  console.log('Anonymous user detected, allowing for development testing');
                }
                setShowRoleModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold transition-colors"
            >
              Join the Crew
            </button>
          )}
        </div>

        {/* Current Crew */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {gameState.playerRoles.map((player) => (
            <div key={player.username} className="bg-black/30 border border-gray-700 rounded p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{ROLE_EMOJIS[player.role]}</span>
                <div>
                  <div className="font-bold text-sm">{player.username}</div>
                  <div className="text-xs text-gray-400 capitalize">
                    {player.role.replace('-', ' ')}
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-300 italic">"{player.justification}"</p>
            </div>
          ))}
        </div>

        {/* Available Roles */}
        <div className="text-sm text-gray-400">
          <p className="mb-2">Available roles:</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ROLE_EMOJIS) as HeistRole[]).map((role) => {
              const taken = gameState.playerRoles.some((p) => p.role === role);
              return (
                <span
                  key={role}
                  className={`px-2 py-1 rounded text-xs ${
                    taken ? 'bg-red-900/50 text-red-300' : 'bg-green-900/50 text-green-300'
                  }`}
                >
                  {ROLE_EMOJIS[role]} {role.replace('-', ' ')} {taken && '(taken)'}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Start Heist Button */}
      {canStartHeist && (
        <div className="text-center">
          <button
            onClick={startHeist}
            className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 px-8 py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
          >
            🚨 START THE HEIST 🚨
          </button>
          <p className="text-sm text-gray-400 mt-2">Ready to execute the plan!</p>
        </div>
      )}

      {/* Role Selection Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Join the Crew</h3>

            <div className="mb-4">
              <label className="block text-sm font-bold mb-2">Choose your role:</label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(ROLE_EMOJIS) as HeistRole[]).map((role) => {
                  const taken = gameState.playerRoles.some((p) => p.role === role);
                  return (
                    <button
                      key={role}
                      disabled={taken}
                      onClick={() => setSelectedRole(role)}
                      className={`p-3 rounded border text-left transition-colors ${
                        selectedRole === role
                          ? 'border-blue-500 bg-blue-900/30'
                          : taken
                            ? 'border-red-500 bg-red-900/30 opacity-50 cursor-not-allowed'
                            : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span>{ROLE_EMOJIS[role]}</span>
                        <span className="font-bold text-sm capitalize">
                          {role.replace('-', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{ROLE_DESCRIPTIONS[role]}</p>
                      {taken && <p className="text-xs text-red-400 mt-1">Already taken</p>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-bold mb-2">
                Why are you perfect for this role?
              </label>
              <textarea
                value={roleJustification}
                onChange={(e) => setRoleJustification(e.target.value)}
                placeholder="Convince the crew why you're the right person for the job..."
                className="w-full p-3 bg-black/30 border border-gray-600 rounded resize-none"
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowRoleModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClaimRole}
                disabled={!selectedRole || !roleJustification.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded transition-colors"
              >
                Join Crew
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
