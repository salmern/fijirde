import express from 'express';
import {
  InitResponse,
  VoteResponse,
  ClaimRoleResponse,
  GameUpdateResponse,
  StartHeistResponse,
  GameState,
  HeistRole,
  PlayerRole,
} from '../shared/types/api';
import { redis, reddit, createServer, context, getServerPort } from '@devvit/web/server';
import { createPost } from './core/post';
import { generateHeistEvent, generateHeistTargets } from './core/heist-ai';

const app = express();

// Middleware for JSON body parsing
app.use(express.json());
// Middleware for URL-encoded body parsing
app.use(express.urlencoded({ extended: true }));
// Middleware for plain text body parsing
app.use(express.text());

const router = express.Router();

// Helper function to get game state from Redis
async function getGameState(postId: string): Promise<GameState> {
  const gameStateStr = await redis.get(`heist:${postId}:state`);
  if (gameStateStr) {
    return JSON.parse(gameStateStr);
  }

  // Initialize new game state
  const initialTargets = await generateHeistTargets();
  const initialState: GameState = {
    phase: 'planning',
    currentHeist: null,
    availableTargets: initialTargets,
    playerRoles: [],
    events: [],
    votingEndsAt: null,
    heistStartedAt: null,
  };

  await redis.set(`heist:${postId}:state`, JSON.stringify(initialState));
  return initialState;
}

// Helper function to save game state to Redis
async function saveGameState(postId: string, gameState: GameState): Promise<void> {
  await redis.set(`heist:${postId}:state`, JSON.stringify(gameState));
}

router.get<{ postId: string }, InitResponse | { status: string; message: string }>(
  '/api/init',
  async (_req, res): Promise<void> => {
    const { postId } = context;

    if (!postId) {
      console.error('API Init Error: postId not found in devvit context');
      res.status(400).json({
        status: 'error',
        message: 'postId is required but missing from context',
      });
      return;
    }

    try {
      const [gameState, username] = await Promise.all([
        getGameState(postId),
        reddit.getCurrentUsername(),
      ]);

      res.json({
        type: 'init',
        postId: postId,
        gameState,
        username: username ?? 'anonymous',
      });
    } catch (error) {
      console.error(`API Init Error for post ${postId}:`, error);
      let errorMessage = 'Unknown error during initialization';
      if (error instanceof Error) {
        errorMessage = `Initialization failed: ${error.message}`;
      }
      res.status(400).json({ status: 'error', message: errorMessage });
    }
  }
);

router.get<{ postId: string }, GameUpdateResponse | { status: string; message: string }>(
  '/api/game-state',
  async (_req, res): Promise<void> => {
    const { postId } = context;
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const gameState = await getGameState(postId);
      
      // Generate new events if in execution phase and not enough events yet
      if (gameState.phase === 'execution' && gameState.currentHeist && gameState.events.length < 10) {
        const lastEventTime = gameState.events.length > 0 
          ? Math.max(...gameState.events.map(e => e.timestamp))
          : gameState.heistStartedAt || 0;
        
        const timeSinceLastEvent = Date.now() - lastEventTime;
        
        // Generate new event if enough time has passed (3 seconds minimum)
        if (timeSinceLastEvent > 3000) {
          const newEvent = await generateHeistEvent(
            gameState.currentHeist,
            gameState.playerRoles,
            gameState.events
          );
          gameState.events.push(newEvent);
          
          // Check if heist should end
          const failureCount = gameState.events.filter((e) => e.type === 'failure').length;
          const successCount = gameState.events.filter((e) => e.type === 'success').length;

          if (gameState.events.length >= 8 || failureCount >= 4 || successCount >= 6) {
            gameState.phase = 'results';
          }
          
          await saveGameState(postId, gameState);
        }
      }
      
      res.json({
        type: 'game-update',
        postId,
        gameState,
      });
    } catch (error) {
      console.error(`API Game State Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to get game state' });
    }
  }
);

router.post<
  { postId: string },
  VoteResponse | { status: string; message: string },
  { targetId: string }
>('/api/vote', async (req, res): Promise<void> => {
  const { postId } = context;
  const { targetId } = req.body;

  if (!postId) {
    res.status(400).json({
      status: 'error',
      message: 'postId is required',
    });
    return;
  }

  try {
    const gameState = await getGameState(postId);

    // Find and update the target
    const targetIndex = gameState.availableTargets.findIndex((t) => t.id === targetId);
    if (targetIndex === -1) {
      res.status(400).json({ status: 'error', message: 'Target not found' });
      return;
    }

    const target = gameState.availableTargets[targetIndex];
    if (!target) {
      res.status(400).json({ status: 'error', message: 'Target not found' });
      return;
    }

    target.votes += 1;
    const newVoteCount = target.votes;

    // Check if this target now has the most votes and should become current heist
    const mostVotedTarget = gameState.availableTargets.reduce((prev, current) =>
      current.votes > prev.votes ? current : prev
    );

    if (mostVotedTarget.votes >= 3 && !gameState.currentHeist) {
      gameState.currentHeist = mostVotedTarget;
      gameState.phase = 'voting';
    }

    await saveGameState(postId, gameState);

    res.json({
      type: 'vote',
      postId,
      targetId,
      newVoteCount,
    });
  } catch (error) {
    console.error(`API Vote Error for post ${postId}:`, error);
    res.status(400).json({ status: 'error', message: 'Failed to process vote' });
  }
});

router.post<
  { postId: string },
  ClaimRoleResponse | { status: string; message: string },
  { role: HeistRole; justification: string }
>('/api/claim-role', async (req, res): Promise<void> => {
  const { postId } = context;
  const { role, justification } = req.body;

  if (!postId) {
    res.status(400).json({
      status: 'error',
      message: 'postId is required',
    });
    return;
  }

  try {
    const [gameState, username] = await Promise.all([
      getGameState(postId),
      reddit.getCurrentUsername(),
    ]);

    // Handle anonymous users in development
    let effectiveUsername = username;
    if (!username || username === 'anonymous') {
      // Generate a random username for development testing
      effectiveUsername = `anonymous_${Math.random().toString(36).substr(2, 6)}`;
      console.log(`No username found, using ${effectiveUsername} for development testing`);
    }

    console.log(`User ${effectiveUsername} attempting to claim role ${role}`);

    // Check if role is already taken
    const roleExists = gameState.playerRoles.some((p) => p.role === role);
    if (roleExists) {
      res.json({
        type: 'claim-role',
        postId,
        success: false,
        message: 'Role already taken',
      });
      return;
    }

    // Check if user already has a role
    const userExists = gameState.playerRoles.some((p) => p.username === effectiveUsername);
    if (userExists) {
      res.json({
        type: 'claim-role',
        postId,
        success: false,
        message: 'You already have a role in this heist',
      });
      return;
    }

    // Add player to the crew
    const newPlayer: PlayerRole = {
      username: effectiveUsername,
      role,
      justification,
      timestamp: Date.now(),
    };

    gameState.playerRoles.push(newPlayer);
    await saveGameState(postId, gameState);

    res.json({
      type: 'claim-role',
      postId,
      success: true,
      role,
      message: `Welcome to the crew, ${effectiveUsername}!`,
    });
  } catch (error) {
    console.error(`API Claim Role Error for post ${postId}:`, error);
    res.status(400).json({ status: 'error', message: 'Failed to claim role' });
  }
});

router.post<{ postId: string }, StartHeistResponse | { status: string; message: string }, unknown>(
  '/api/start-heist',
  async (_req, res): Promise<void> => {
    const { postId } = context;

    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const gameState = await getGameState(postId);

      if (!gameState.currentHeist) {
        res.json({
          type: 'start-heist',
          postId,
          success: false,
          message: 'No heist target selected',
        });
        return;
      }

      if (gameState.playerRoles.length < 1) {
        res.json({
          type: 'start-heist',
          postId,
          success: false,
          message: 'Need at least 1 crew member to start the heist',
        });
        return;
      }

      // Start the heist
      gameState.phase = 'execution';
      gameState.heistStartedAt = Date.now();

      // Generate initial heist event
      const initialEvent = await generateHeistEvent(
        gameState.currentHeist,
        gameState.playerRoles,
        []
      );
      gameState.events.push(initialEvent);

      await saveGameState(postId, gameState);

      // Events will be generated on-demand when client polls for updates

      res.json({
        type: 'start-heist',
        postId,
        success: true,
        message: 'The heist has begun!',
      });
    } catch (error) {
      console.error(`API Start Heist Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to start heist' });
    }
  }
);

router.post<{ postId: string }, { status: string; message: string }, unknown>(
  '/api/reset-game',
  async (_req, res): Promise<void> => {
    const { postId } = context;

    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      // Delete the existing game state
      await redis.del(`heist:${postId}:state`);

      res.json({
        status: 'success',
        message: 'Game reset successfully',
      });
    } catch (error) {
      console.error(`API Reset Game Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to reset game' });
    }
  }
);



router.post('/internal/on-app-install', async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      status: 'success',
      message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});

router.post('/internal/menu/post-create', async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});

// Use router middleware
app.use(router);

// Get port from environment variable with fallback
const port = getServerPort();

const server = createServer(app);
server.on('error', (err) => console.error(`server error; ${err.stack}`));
server.listen(port);
