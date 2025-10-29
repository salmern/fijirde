import { useCallback, useEffect, useState } from 'react';
import type {
  InitResponse,
  VoteResponse,
  ClaimRoleResponse,
  GameUpdateResponse,
  GameState,
  HeistRole,
} from '../../shared/types/api';

interface HeistGameState {
  gameState: GameState | null;
  username: string | null;
  loading: boolean;
}

export const useHeistGame = () => {
  const [state, setState] = useState<HeistGameState>({
    gameState: null,
    username: null,
    loading: true,
  });
  const [postId, setPostId] = useState<string | null>(null);

  // fetch initial data
  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch('/api/init');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: InitResponse = await res.json();
        if (data.type !== 'init') throw new Error('Unexpected response');
        setState({
          gameState: data.gameState,
          username: data.username,
          loading: false,
        });
        setPostId(data.postId);
      } catch (err) {
        console.error('Failed to init heist game', err);
        setState((prev) => ({ ...prev, loading: false }));
      }
    };
    void init();
  }, []);

  // Poll for game updates every 3 seconds
  useEffect(() => {
    if (!postId || state.loading) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/game-state');
        if (!res.ok) return;
        const data: GameUpdateResponse = await res.json();
        if (data.type === 'game-update') {
          setState((prev) => ({ ...prev, gameState: data.gameState }));
        }
      } catch (err) {
        console.error('Failed to fetch game updates', err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [postId, state.loading]);

  const voteForTarget = useCallback(
    async (targetId: string) => {
      if (!postId) return;
      try {
        const res = await fetch('/api/vote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetId }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: VoteResponse = await res.json();

        // Update local state optimistically
        setState((prev) => {
          if (!prev.gameState) return prev;
          const updatedTargets = prev.gameState.availableTargets.map((target) =>
            target.id === targetId ? { ...target, votes: data.newVoteCount } : target
          );
          return {
            ...prev,
            gameState: {
              ...prev.gameState,
              availableTargets: updatedTargets,
            },
          };
        });
      } catch (err) {
        console.error('Failed to vote', err);
      }
    },
    [postId]
  );

  const claimRole = useCallback(
    async (role: HeistRole, justification: string) => {
      if (!postId) return;
      try {
        const res = await fetch('/api/claim-role', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ role, justification }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ClaimRoleResponse = await res.json();

        if (data.success) {
          // Refresh game state to get updated roles
          const gameRes = await fetch('/api/game-state');
          if (gameRes.ok) {
            const gameData: GameUpdateResponse = await gameRes.json();
            setState((prev) => ({ ...prev, gameState: gameData.gameState }));
          }
        }

        return data;
      } catch (err) {
        console.error('Failed to claim role', err);
        return { type: 'claim-role' as const, postId, success: false, message: 'Network error' };
      }
    },
    [postId]
  );

  const startHeist = useCallback(async () => {
    if (!postId) return;
    try {
      const res = await fetch('/api/start-heist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('Failed to start heist', err);
    }
  }, [postId]);

  return {
    ...state,
    voteForTarget,
    claimRole,
    startHeist,
  } as const;
};
