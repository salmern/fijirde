// Game State Types
export type GamePhase = 'planning' | 'voting' | 'execution' | 'results';

export type HeistRole =
  | 'mastermind'
  | 'hacker'
  | 'distraction'
  | 'getaway'
  | 'inside-person'
  | 'lookout';

export type HeistTarget = {
  id: string;
  name: string;
  description: string;
  difficulty: number;
  votes: number;
};

export type HeistEvent = {
  id: string;
  type: 'complication' | 'success' | 'failure' | 'twist';
  message: string;
  timestamp: number;
  aiGenerated: boolean;
};

export type PlayerRole = {
  username: string;
  role: HeistRole;
  justification: string;
  timestamp: number;
};

export type GameState = {
  phase: GamePhase;
  currentHeist: HeistTarget | null;
  availableTargets: HeistTarget[];
  playerRoles: PlayerRole[];
  events: HeistEvent[];
  votingEndsAt: number | null;
  heistStartedAt: number | null;
};

// API Response Types
export type InitResponse = {
  type: 'init';
  postId: string;
  gameState: GameState;
  username: string;
};

export type VoteResponse = {
  type: 'vote';
  postId: string;
  targetId: string;
  newVoteCount: number;
};

export type ClaimRoleResponse = {
  type: 'claim-role';
  postId: string;
  success: boolean;
  role?: HeistRole;
  message: string;
};

export type GameUpdateResponse = {
  type: 'game-update';
  postId: string;
  gameState: GameState;
};

export type StartHeistResponse = {
  type: 'start-heist';
  postId: string;
  success: boolean;
  message: string;
};
