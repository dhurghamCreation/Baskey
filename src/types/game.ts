export type Screen = 
  | 'loading' 
  | 'mainMenu' 
  | 'teamSelect' 
  | 'game' 
  | 'pause' 
  | 'shop' 
  | 'collections' 
  | 'seasons' 
  | 'objectives' 
  | 'training' 
  | 'settings' 
  | 'win';

export interface PlayerRating {
  overall: number;
  speed: number;
  shooting: number;
  defense: number;
  dribbling: number;
  stamina: number;
  strength: number;
  vertical: number;
  potential: number;
}

export interface Player {
  id: number;
  firstName: string;
  lastName: string;
  number: number;
  position: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  team: string;
  ratings: PlayerRating;
  xp: number;
  level: number;
  gamesPlayed: number;
  injury: boolean;
  height: number;
  weight: number;
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  stamina: number;
  state: PlayerState;
  isAI: boolean;
  isUser: boolean;
  color: string;
  teamSide: 'home' | 'away';
  hasBall: boolean;
  fouls: number;
}

export type PlayerState = 'huddle' | 'offense' | 'defense' | 'celebrating' | 'frustrated';

export interface Team {
  id: string;
  name: string;
  city: string;
  abbreviation: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  players: Player[];
  wins: number;
  losses: number;
  rating: number;
}

export interface Court {
  id: string;
  name: string;
  location: string;
  background: string;
  floorColor: string;
  threePointColor: string;
  crowdColor: string;
  unlocked: boolean;
  price: number;
}

export interface BallState {
  x: number; y: number; vx: number; vy: number;
  radius: number; held: boolean; heldBy: number | null;
}

export interface GameState {
  phase: 'tipoff' | 'action' | 'bucket' | 'foul' | 'timeout' | 'quarterEnd' | 'gameOver';
  quarter: number;
  clock: number;
  homeScore: number;
  awayScore: number;
  homeFouls: number;
  awayFouls: number;
  possession: 'home' | 'away';
  ballCarrier: number | null;
  homePlayers: Player[];
  awayPlayers: Player[];
  allPlayers: Player[];
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  type: 'court' | 'playerCard' | 'booster' | 'cosmetic' | 'ball';
  price: number;
  currency: 'coins' | 'gems';
  image: string;
  unlocked: boolean;
  effect?: string;
}

export interface Season {
  id: number;
  name: string;
  tier: string;
  startDate: number;
  endDate: number;
  completed: boolean;
  rewards: SeasonReward[];
}

export interface SeasonReward {
  level: number;
  xpRequired: number;
  rewardType: 'coins' | 'gems' | 'playerCard' | 'court' | 'booster' | 'cosmetic' | 'ball';
  rewardName: string;
  rewardAmount: number;
  claimed: boolean;
}

export interface Objective {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'season';
  requirement: number;
  progress: number;
  completed: boolean;
  claimed: boolean;
  reward: { type: 'coins' | 'gems' | 'xp' | 'cosmetic' | 'playerCard'; amount: number };
}

export interface TrainingDrill {
  id: string;
  name: string;
  description: string;
  statBoosted: keyof PlayerRating;
  duration: number;
  xpReward: number;
  difficulty: 'easy' | 'medium' | 'hard';
  unlocked: boolean;
}

export interface CollectionItem {
  id: string;
  name: string;
  description: string;
  type: 'playerCard' | 'team' | 'court' | 'trophy' | 'basketball' | 'jersey';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  obtained: boolean;
  image: string;
}

export interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  assists: number;
  rebounds: number;
  steals: number;
  blocks: number;
  fouls: number;
  threePointers: number;
  fieldGoals: number;
  freeThrows: number;
  winStreak: number;
  bestScore: number;
}

export interface TouchControls {
  joystick: { x: number; y: number; active: boolean };
  shootPressed: boolean;
  passPressed: boolean;
  defendPressed: boolean;
  blockPressed: boolean;
  stealPressed: boolean;
  sprintPressed: boolean;
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  difficulty: 'rookie' | 'pro' | 'allStar' | 'hallOfFame';
  quarterLength: number;
  controllerVibration: boolean;
  showShotMeter: boolean;
  autoSubstitution: boolean;
  language: string;
}

export const POSITION_NAMES: Record<string, string> = {
  PG: 'Point Guard',
  SG: 'Shooting Guard',
  SF: 'Small Forward',
  PF: 'Power Forward',
  C: 'Center'
};

export const SKIN_TONES = ['#8d5524', '#c68642', '#e0ac69', '#f1c27d', '#ffdbac', '#f5deb3', '#ffe0bd', '#d4a574'];
export const HAIR_STYLES = ['bald', 'short', 'curly', 'afro', 'braids', 'mohawk', 'flatTop', 'fade'];

// Full court dimensions - Standard basketball court layout
// The court is vertical (top-down view), with baskets at TOP and BOTTOM
export const COURT_DIMENSIONS = {
  WIDTH: 1530,
  HEIGHT: 820,
  COURT_LEFT: 100,
  COURT_RIGHT: 1430,
  COURT_TOP: 30,
  COURT_BOTTOM: 790,
  // Home basket at bottom (y near COURT_BOTTOM)
  HOME_RIM_X: 765,
  HOME_RIM_Y: 740,
  // Away basket at top (y near COURT_TOP)
  AWAY_RIM_X: 765,
  AWAY_RIM_Y: 80,
  THREE_POINT_DIST: 180,
  FREE_THROW_DIST: 120,
  CENTER_CIRCLE_RADIUS: 60,
  HALF_COURT_Y: 410,
};

// Game constants
export const GAME_CONSTANTS = {
  PLAYER_SPEED: 4,
  SPRINT_MULTIPLIER: 1.6,
  DRIBBLE_HEIGHT: 12,
  BALL_RADIUS: 14,
  GRAVITY: 0.6,
  MAX_STAMINA: 100,
  STEAL_RANGE: 45,
  STEAL_CHANCE: 0.35,
  BLOCK_RANGE: 55,
  BLOCK_CHANCE: 0.3,
  PASS_SPEED: 8,
  SHOOT_POWER: 16,
  FOUL_RANGE: 40,
  FOUL_CHANCE: 0.15,
  WIN_SCORE: 21,
  QUARTER_DURATION: 120, // seconds
  NUM_QUARTERS: 4,
};