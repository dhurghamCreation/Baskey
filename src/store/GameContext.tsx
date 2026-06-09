import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { Player, PlayerStats, GameSettings, Screen, ShopItem, Season, Objective, CollectionItem, TrainingDrill } from '../types/game';
import { USER_PLAYER, SHOP_ITEMS, SEASONS, OBJECTIVES, COLLECTION_ITEMS, TRAINING_DRILLS } from '../data/teams';

interface GameState {
  screen: Screen;
  userPlayer: Player;
  stats: PlayerStats;
  coins: number;
  gems: number;
  xp: number;
  seasonXp: number;
  settings: GameSettings;
  shopItems: ShopItem[];
  seasons: Season[];
  objectives: Objective[];
  collectionItems: CollectionItem[];
  trainingDrills: TrainingDrill[];
  unlockedCourts: string[];
  currentCourtId: string;
  selectedTeamId: string | null;
  activeBoosters: { type: string; expiresAt: number }[];
  gameHistory: { won: boolean; score: number; opponent: string; date: number }[];
}

type Action =
  | { type: 'SET_SCREEN'; screen: Screen }
  | { type: 'ADD_COINS'; amount: number }
  | { type: 'ADD_GEMS'; amount: number }
  | { type: 'ADD_XP'; amount: number }
  | { type: 'ADD_SEASON_XP'; amount: number }
  | { type: 'UPDATE_PLAYER'; player: Partial<Player> }
  | { type: 'BUY_ITEM'; itemId: string }
  | { type: 'UNLOCK_COURT'; courtId: string }
  | { type: 'SET_COURT'; courtId: string }
  | { type: 'CLAIM_REWARD'; seasonId: number; level: number }
  | { type: 'CLAIM_OBJECTIVE'; objectiveId: string }
  | { type: 'ADD_GAME_RESULT'; result: { won: boolean; score: number; opponent: string } }
  | { type: 'UPDATE_STATS'; stats: Partial<PlayerStats> }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<GameSettings> }
  | { type: 'TRAIN_STAT'; drillId: string }
  | { type: 'RESET_DAILY' }
  | { type: 'SET_TEAM'; teamId: string };

const initialState: GameState = {
  screen: 'loading',
  userPlayer: USER_PLAYER,
  stats: {
    gamesPlayed: 0, wins: 0, losses: 0, points: 0, assists: 0, rebounds: 0,
    steals: 0, blocks: 0, fouls: 0, threePointers: 0,
    fieldGoals: 0, freeThrows: 0, winStreak: 0, bestScore: 0
  },
  coins: 500,
  gems: 20,
  xp: 0,
  seasonXp: 0,
  settings: {
    musicVolume: 70, sfxVolume: 80, difficulty: 'pro',
    quarterLength: 120, controllerVibration: true,
    showShotMeter: true, autoSubstitution: false, language: 'English'
  },
  shopItems: SHOP_ITEMS,
  seasons: SEASONS,
  objectives: OBJECTIVES,
  collectionItems: COLLECTION_ITEMS,
  trainingDrills: TRAINING_DRILLS,
  unlockedCourts: ['main'],
  currentCourtId: 'main',
  selectedTeamId: null,
  activeBoosters: [],
  gameHistory: []
};

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, screen: action.screen };
    case 'ADD_COINS':
      return { ...state, coins: state.coins + action.amount };
    case 'ADD_GEMS':
      return { ...state, gems: state.gems + action.amount };
    case 'ADD_XP':
      return { ...state, xp: state.xp + action.amount };
    case 'ADD_SEASON_XP':
      return { ...state, seasonXp: state.seasonXp + action.amount };
    case 'UPDATE_PLAYER':
      return { ...state, userPlayer: { ...state.userPlayer, ...action.player } };
    case 'BUY_ITEM':
      return {
        ...state,
        shopItems: state.shopItems.map(item =>
          item.id === action.itemId ? { ...item, unlocked: true } : item
        ),
        coins: state.coins - (state.shopItems.find(i => i.id === action.itemId)?.price || 0)
      };
    case 'UNLOCK_COURT':
      return {
        ...state,
        unlockedCourts: [...state.unlockedCourts, action.courtId]
      };
    case 'SET_COURT':
      return { ...state, currentCourtId: action.courtId };
    case 'CLAIM_REWARD':
      return {
        ...state,
        seasons: state.seasons.map(season =>
          season.id === action.seasonId
            ? {
                ...season,
                rewards: season.rewards.map(r =>
                  r.level === action.level ? { ...r, claimed: true } : r
                )
              }
            : season
        )
      };
    case 'CLAIM_OBJECTIVE':
      return {
        ...state,
        objectives: state.objectives.map(obj =>
          obj.id === action.objectiveId ? { ...obj, claimed: true } : obj
        )
      };
    case 'ADD_GAME_RESULT':
      return {
        ...state,
        gameHistory: [
          ...state.gameHistory,
          { ...action.result, date: Date.now() }
        ],
        stats: {
          ...state.stats,
          gamesPlayed: state.stats.gamesPlayed + 1,
          winStreak: action.result.won ? state.stats.winStreak + 1 : 0,
          bestScore: Math.max(state.stats.bestScore, action.result.score),
          points: state.stats.points + action.result.score
        }
      };
    case 'UPDATE_STATS':
      return { ...state, stats: { ...state.stats, ...action.stats } };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.settings } };
    case 'TRAIN_STAT': {
      const drill = state.trainingDrills.find(d => d.id === action.drillId);
      if (!drill) return state;
      const stat = drill.statBoosted;
      const player = { ...state.userPlayer };
      const maxStatIncrease = 5;
      const currentVal = player.ratings[stat] as number;
      const newVal = Math.min(99, currentVal + 1);
      player.ratings = {
        ...player.ratings,
        [stat]: newVal,
        overall: calcOverall({ ...player.ratings, [stat]: newVal })
      };
      return {
        ...state,
        userPlayer: player,
        xp: state.xp + drill.xpReward
      };
    }
    case 'RESET_DAILY':
      return {
        ...state,
        objectives: state.objectives.map(obj =>
          obj.type === 'daily' ? { ...obj, progress: 0, completed: false, claimed: false } : obj
        )
      };
    case 'SET_TEAM':
      return { ...state, selectedTeamId: action.teamId };
    default:
      return state;
  }
}

function calcOverall(ratings: any): number {
  const { overall, ...stats } = ratings;
  const values = Object.values(stats) as number[];
  return Math.round(values.reduce((a: number, b: number) => a + b, 0) / values.length);
}

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<Action>;
  setScreen: (screen: Screen) => void;
  addCoins: (amount: number) => void;
  addGems: (amount: number) => void;
  addXp: (amount: number) => void;
  buyItem: (itemId: string) => void;
  trainDrill: (drillId: string) => void;
  endGame: (won: boolean, score: number, opponent: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const setScreen = useCallback((screen: Screen) => dispatch({ type: 'SET_SCREEN', screen }), []);
  const addCoins = useCallback((amount: number) => dispatch({ type: 'ADD_COINS', amount }), []);
  const addGems = useCallback((amount: number) => dispatch({ type: 'ADD_GEMS', amount }), []);
  const addXp = useCallback((amount: number) => dispatch({ type: 'ADD_XP', amount }), []);
  const buyItem = useCallback((itemId: string) => dispatch({ type: 'BUY_ITEM', itemId }), []);
  const trainDrill = useCallback((drillId: string) => dispatch({ type: 'TRAIN_STAT', drillId }), []);
  const endGame = useCallback((won: boolean, score: number, opponent: string) => {
    dispatch({ type: 'ADD_GAME_RESULT', result: { won, score, opponent } });
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch, setScreen, addCoins, addGems, addXp, buyItem, trainDrill, endGame }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}