import { Team, Player, PlayerRating, Court, ShopItem, Season, Objective, TrainingDrill, CollectionItem } from '../types/game';

// Helper to create player ratings
const r = (overall: number, speed: number, shooting: number, defense: number, dribbling: number, stamina: number, strength: number, vertical: number, potential: number): PlayerRating => ({
  overall, speed, shooting, defense, dribbling, stamina, strength, vertical, potential
});

const makePlayer = (
  id: number, first: string, last: string, num: number, pos: 'PG' | 'SG' | 'SF' | 'PF' | 'C',
  team: string, ratings: PlayerRating, height: number, weight: number, skinTone: string, hair: string, hairColor: string
): Player => ({
  id, firstName: first, lastName: last, number: num, position: pos, team,
  ratings, xp: 0, level: 1, gamesPlayed: 0, injury: false,
  height, weight, skinTone, hairStyle: hair, hairColor,
  x: 0, y: 0, vx: 0, vy: 0, stamina: 100, state: 'huddle', isAI: true, isUser: false, color: '', teamSide: 'home',
  hasBall: false, fouls: 0
});

export const GENERIC_TEAMS: Team[] = [
  {
    id: 'phoenix', name: 'Phoenix Flames', city: 'Phoenix', abbreviation: 'PHX',
    primaryColor: '#E56020', secondaryColor: '#1B1B2F', logo: '🔥', wins: 45, losses: 37, rating: 88,
    players: [
      makePlayer(101, 'Devin', 'Booker', 1, 'PG', 'Phoenix Flames', r(92, 85, 92, 55, 88, 90, 60, 78, 85), 78, 206, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(102, 'Kevin', 'Durant', 7, 'SF', 'Phoenix Flames', r(94, 82, 90, 75, 80, 88, 72, 85, 80), 83, 240, '#8d5524', 'bald', '#000000'),
      makePlayer(103, 'Bradley', 'Beal', 3, 'SG', 'Phoenix Flames', r(87, 80, 85, 60, 82, 85, 55, 75, 78), 76, 207, '#c68642', 'short', '#1a1a1a'),
      makePlayer(104, 'Deandre', 'Ayton', 22, 'C', 'Phoenix Flames', r(85, 70, 60, 78, 55, 82, 88, 80, 82), 83, 250, '#8d5524', 'short', '#000000'),
      makePlayer(105, 'Jusuf', 'Nurkic', 20, 'C', 'Phoenix Flames', r(80, 55, 55, 75, 50, 75, 90, 60, 72), 84, 290, '#e0ac69', 'short', '#4a3728'),
    ]
  },
  {
    id: 'lakers', name: 'Los Angeles Lakers', city: 'Los Angeles', abbreviation: 'LAL',
    primaryColor: '#552583', secondaryColor: '#FDB927', logo: '👑', wins: 47, losses: 35, rating: 90,
    players: [
      makePlayer(201, 'LeBron', 'James', 23, 'SF', 'Los Angeles Lakers', r(96, 82, 80, 70, 88, 85, 90, 85, 60), 81, 250, '#8d5524', 'bald', '#000000'),
      makePlayer(202, 'Anthony', 'Davis', 3, 'PF', 'Los Angeles Lakers', r(92, 78, 78, 88, 65, 75, 85, 88, 80), 82, 253, '#8d5524', 'bald', '#000000'),
      makePlayer(203, 'Austin', 'Reaves', 15, 'SG', 'Los Angeles Lakers', r(80, 78, 82, 65, 78, 82, 55, 70, 82), 77, 197, '#f1c27d', 'short', '#8B4513'),
      makePlayer(204, 'D\'Angelo', 'Russell', 1, 'PG', 'Los Angeles Lakers', r(82, 75, 80, 50, 82, 78, 50, 68, 78), 75, 193, '#c68642', 'short', '#1a1a1a'),
      makePlayer(205, 'Rui', 'Hachimura', 28, 'PF', 'Los Angeles Lakers', r(78, 72, 75, 68, 60, 76, 72, 75, 80), 80, 230, '#e0ac69', 'short', '#1a1a1a'),
    ]
  },
  {
    id: 'celtics', name: 'Boston Celtics', city: 'Boston', abbreviation: 'BOS',
    primaryColor: '#007A33', secondaryColor: '#BA9653', logo: '🍀', wins: 64, losses: 18, rating: 95,
    players: [
      makePlayer(301, 'Jayson', 'Tatum', 0, 'SF', 'Boston Celtics', r(93, 82, 88, 78, 82, 88, 75, 82, 90), 80, 210, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(302, 'Jaylen', 'Brown', 7, 'SG', 'Boston Celtics', r(89, 85, 82, 75, 80, 85, 72, 80, 85), 78, 223, '#c68642', 'short', '#000000'),
      makePlayer(303, 'Jrue', 'Holiday', 4, 'PG', 'Boston Celtics', r(85, 78, 78, 85, 80, 82, 68, 72, 78), 76, 205, '#8d5524', 'bald', '#000000'),
      makePlayer(304, 'Kristaps', 'Porzingis', 8, 'C', 'Boston Celtics', r(86, 68, 80, 78, 55, 70, 78, 82, 78), 87, 240, '#f1c27d', 'short', '#D4A574'),
      makePlayer(305, 'Derrick', 'White', 9, 'PG', 'Boston Celtics', r(80, 78, 75, 78, 75, 80, 55, 70, 80), 76, 190, '#f1c27d', 'bald', '#000000'),
    ]
  },
  {
    id: 'warriors', name: 'Golden State Warriors', city: 'San Francisco', abbreviation: 'GSW',
    primaryColor: '#1D428A', secondaryColor: '#FFC72C', logo: '🌉', wins: 46, losses: 36, rating: 89,
    players: [
      makePlayer(401, 'Stephen', 'Curry', 30, 'PG', 'Golden State Warriors', r(95, 85, 98, 55, 92, 85, 48, 70, 75), 74, 185, '#e0ac69', 'short', '#1a1a1a'),
      makePlayer(402, 'Klay', 'Thompson', 11, 'SG', 'Golden State Warriors', r(84, 75, 88, 72, 65, 78, 60, 72, 72), 78, 215, '#c68642', 'short', '#1a1a1a'),
      makePlayer(403, 'Draymond', 'Green', 23, 'PF', 'Golden State Warriors', r(80, 70, 60, 88, 70, 82, 82, 72, 70), 78, 230, '#8d5524', 'bald', '#000000'),
      makePlayer(404, 'Andrew', 'Wiggins', 22, 'SF', 'Golden State Warriors', r(82, 82, 72, 75, 68, 80, 70, 82, 78), 79, 197, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(405, 'Jonathan', 'Kuminga', 0, 'PF', 'Golden State Warriors', r(78, 82, 65, 68, 60, 76, 78, 85, 88), 80, 225, '#8d5524', 'short', '#000000'),
    ]
  },
  {
    id: 'bucks', name: 'Milwaukee Bucks', city: 'Milwaukee', abbreviation: 'MIL',
    primaryColor: '#00471B', secondaryColor: '#EEE1C6', logo: '🦌', wins: 49, losses: 33, rating: 91,
    players: [
      makePlayer(501, 'Giannis', 'Antetokounmpo', 34, 'PF', 'Milwaukee Bucks', r(96, 85, 65, 82, 80, 88, 95, 90, 85), 83, 242, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(502, 'Damian', 'Lillard', 0, 'PG', 'Milwaukee Bucks', r(90, 82, 90, 55, 88, 82, 55, 72, 78), 74, 195, '#c68642', 'short', '#1a1a1a'),
      makePlayer(503, 'Khris', 'Middleton', 22, 'SF', 'Milwaukee Bucks', r(84, 72, 82, 70, 75, 78, 62, 70, 80), 79, 222, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(504, 'Brook', 'Lopez', 11, 'C', 'Milwaukee Bucks', r(80, 50, 75, 78, 40, 72, 85, 60, 72), 85, 282, '#f1c27d', 'short', '#D4A574'),
      makePlayer(505, 'Bobby', 'Portis', 9, 'PF', 'Milwaukee Bucks', r(78, 68, 72, 65, 50, 76, 78, 72, 78), 82, 250, '#8d5524', 'short', '#1a1a1a'),
    ]
  },
  {
    id: 'nuggets', name: 'Denver Nuggets', city: 'Denver', abbreviation: 'DEN',
    primaryColor: '#0E2240', secondaryColor: '#FEC524', logo: '⛏️', wins: 57, losses: 25, rating: 93,
    players: [
      makePlayer(601, 'Nikola', 'Jokic', 15, 'C', 'Denver Nuggets', r(95, 65, 78, 72, 80, 82, 82, 65, 85), 83, 284, '#f1c27d', 'short', '#8B4513'),
      makePlayer(602, 'Jamal', 'Murray', 27, 'PG', 'Denver Nuggets', r(86, 82, 85, 65, 82, 80, 55, 75, 80), 76, 215, '#8d5524', 'short', '#1a1a1a'),
      makePlayer(603, 'Michael', 'Porter Jr.', 1, 'SF', 'Denver Nuggets', r(82, 72, 82, 60, 55, 75, 68, 78, 82), 82, 218, '#f1c27d', 'short', '#8B4513'),
      makePlayer(604, 'Aaron', 'Gordon', 50, 'PF', 'Denver Nuggets', r(80, 78, 65, 78, 60, 78, 80, 85, 78), 80, 235, '#8d5524', 'short', '#000000'),
      makePlayer(605, 'Kentavious', 'Caldwell-Pope', 5, 'SG', 'Denver Nuggets', r(78, 75, 78, 75, 60, 76, 50, 68, 72), 77, 204, '#8d5524', 'bald', '#000000'),
    ]
  },
  {
    id: 'knicks', name: 'New York Knicks', city: 'New York', abbreviation: 'NYK',
    primaryColor: '#F58426', secondaryColor: '#006BB6', logo: '🗽', wins: 50, losses: 32, rating: 88,
    players: [
      makePlayer(701, 'Jalen', 'Brunson', 11, 'PG', 'New York Knicks', r(88, 78, 85, 55, 85, 85, 52, 65, 82), 74, 190, '#c68642', 'short', '#1a1a1a'),
      makePlayer(702, 'Julius', 'Randle', 30, 'PF', 'New York Knicks', r(84, 75, 72, 65, 72, 80, 80, 75, 82), 80, 250, '#8d5524', 'short', '#000000'),
      makePlayer(703, 'OG', 'Anunoby', 8, 'SF', 'New York Knicks', r(82, 80, 72, 85, 55, 78, 78, 80, 80), 79, 232, '#8d5524', 'bald', '#000000'),
      makePlayer(704, 'Mitchell', 'Robinson', 23, 'C', 'New York Knicks', r(78, 55, 50, 82, 35, 72, 85, 85, 78), 84, 240, '#8d5524', 'short', '#000000'),
      makePlayer(705, 'Josh', 'Hart', 3, 'SG', 'New York Knicks', r(76, 78, 68, 72, 65, 82, 62, 70, 78), 76, 215, '#8d5524', 'short', '#000000'),
    ]
  },
  {
    id: 'heat', name: 'Miami Heat', city: 'Miami', abbreviation: 'MIA',
    primaryColor: '#98002E', secondaryColor: '#F9A01B', logo: '🌴', wins: 46, losses: 36, rating: 87,
    players: [
      makePlayer(801, 'Jimmy', 'Butler', 22, 'SF', 'Miami Heat', r(90, 78, 78, 82, 80, 88, 78, 78, 78), 79, 230, '#8d5524', 'short', '#000000'),
      makePlayer(802, 'Bam', 'Adebayo', 13, 'C', 'Miami Heat', r(85, 72, 60, 82, 65, 80, 82, 82, 82), 81, 255, '#8d5524', 'short', '#000000'),
      makePlayer(803, 'Tyler', 'Herro', 14, 'SG', 'Miami Heat', r(82, 78, 82, 55, 78, 78, 48, 68, 82), 77, 195, '#f1c27d', 'short', '#D4A574'),
      makePlayer(804, 'Terry', 'Rozier', 2, 'PG', 'Miami Heat', r(80, 80, 78, 60, 80, 78, 50, 70, 78), 73, 190, '#8d5524', 'short', '#000000'),
      makePlayer(805, 'Kevin', 'Love', 42, 'PF', 'Miami Heat', r(75, 55, 75, 60, 55, 65, 78, 60, 60), 80, 251, '#f1c27d', 'short', '#D4A574'),
    ]
  },
  {
    id: 'mavericks', name: 'Dallas Mavericks', city: 'Dallas', abbreviation: 'DAL',
    primaryColor: '#00538C', secondaryColor: '#B8C4CA', logo: '🤠', wins: 50, losses: 32, rating: 89,
    players: [
      makePlayer(901, 'Luka', 'Doncic', 77, 'PG', 'Dallas Mavericks', r(94, 78, 82, 55, 90, 80, 72, 68, 90), 79, 230, '#f1c27d', 'short', '#8B4513'),
      makePlayer(902, 'Kyrie', 'Irving', 11, 'SG', 'Dallas Mavericks', r(91, 85, 88, 60, 92, 78, 50, 72, 78), 74, 195, '#8d5524', 'short', '#000000'),
      makePlayer(903, 'P.J.', 'Washington', 25, 'PF', 'Dallas Mavericks', r(78, 75, 72, 72, 55, 76, 72, 75, 80), 79, 230, '#8d5524', 'short', '#000000'),
      makePlayer(904, 'Derrick', 'Lively II', 2, 'C', 'Dallas Mavericks', r(75, 60, 50, 75, 40, 70, 80, 85, 85), 85, 230, '#8d5524', 'short', '#000000'),
      makePlayer(905, 'Daniel', 'Gafford', 21, 'C', 'Dallas Mavericks', r(76, 65, 50, 72, 35, 72, 82, 80, 78), 82, 234, '#8d5524', 'short', '#000000'),
    ]
  },
  {
    id: 'sixers', name: 'Philadelphia 76ers', city: 'Philadelphia', abbreviation: 'PHI',
    primaryColor: '#006BB6', secondaryColor: '#ED174C', logo: '🔔', wins: 47, losses: 35, rating: 88,
    players: [
      makePlayer(1001, 'Joel', 'Embiid', 21, 'C', 'Philadelphia 76ers', r(93, 62, 78, 82, 60, 70, 88, 75, 80), 84, 280, '#8d5524', 'short', '#000000'),
      makePlayer(1002, 'Tyrese', 'Maxey', 0, 'PG', 'Philadelphia 76ers', r(87, 90, 82, 55, 85, 82, 45, 72, 88), 74, 200, '#8d5524', 'short', '#000000'),
      makePlayer(1003, 'Paul', 'George', 13, 'SF', 'Philadelphia 76ers', r(85, 78, 82, 78, 75, 78, 68, 78, 72), 80, 220, '#8d5524', 'short', '#000000'),
      makePlayer(1004, 'Kelly', 'Oubre Jr.', 9, 'SF', 'Philadelphia 76ers', r(76, 78, 68, 65, 55, 74, 65, 78, 78), 79, 203, '#8d5524', 'short', '#000000'),
      makePlayer(1005, 'Andre', 'Drummond', 5, 'C', 'Philadelphia 76ers', r(75, 55, 40, 72, 35, 68, 88, 78, 70), 83, 279, '#8d5524', 'short', '#000000'),
    ]
  },
];

// User's custom player
export const USER_PLAYER: Player = {
  id: 1,
  firstName: 'Your',
  lastName: 'Player',
  number: 0,
  position: 'PG',
  team: 'Your Team',
  ratings: r(75, 75, 70, 65, 72, 80, 60, 70, 95),
  xp: 0,
  level: 1,
  gamesPlayed: 0,
  injury: false,
  height: 78,
  weight: 200,
  skinTone: '#e0ac69',
  hairStyle: 'short',
  hairColor: '#1a1a1a',
  x: 0, y: 0, vx: 0, vy: 0, stamina: 100,
  state: 'huddle', isAI: false, isUser: true, color: '#FFD700', teamSide: 'home',
  hasBall: false, fouls: 0
};

// AI team players for user to play against
export const AI_TEAM: Team = {
  id: 'ai-team',
  name: 'Shadow Hawks',
  city: 'Metropolis',
  abbreviation: 'SHW',
  primaryColor: '#2a2a2a',
  secondaryColor: '#ff4444',
  logo: '🦅',
  wins: 38, losses: 44, rating: 82,
  players: [
    makePlayer(5001, 'Shadow', 'Striker', 1, 'PG', 'Shadow Hawks', r(80, 82, 75, 65, 80, 78, 55, 72, 78), 75, 195, '#8d5524', 'short', '#000000'),
    makePlayer(5002, 'Crimson', 'Flash', 7, 'SG', 'Shadow Hawks', r(78, 88, 72, 60, 75, 76, 50, 80, 80), 76, 200, '#c68642', 'mohawk', '#ff0000'),
    makePlayer(5003, 'Iron', 'Wall', 34, 'SF', 'Shadow Hawks', r(76, 70, 65, 80, 55, 74, 78, 72, 76), 79, 225, '#8d5524', 'bald', '#000000'),
    makePlayer(5004, 'Steel', 'Tower', 42, 'PF', 'Shadow Hawks', r(75, 62, 55, 78, 40, 72, 85, 70, 75), 82, 245, '#8d5524', 'short', '#000000'),
    makePlayer(5005, 'Night', 'Hawk', 15, 'C', 'Shadow Hawks', r(74, 55, 50, 76, 35, 70, 82, 75, 74), 84, 260, '#e0ac69', 'afro', '#1a1a1a'),
  ]
};

export const COURTS: Court[] = [
  {
    id: 'main', name: 'Grand Arena', location: 'Phoenix',
    background: 'url("https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=1530") center/cover',
    floorColor: '#C4732E', threePointColor: '#1a3a6a', crowdColor: 'rgba(255,255,255,0.2)', unlocked: true, price: 0
  },
  {
    id: 'beach', name: 'Beach Court', location: 'Miami',
    background: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1530") center/cover',
    floorColor: '#D4A574', threePointColor: '#FF6B35', crowdColor: 'rgba(255,200,100,0.3)', unlocked: false, price: 5000
  },
  {
    id: 'indoor', name: 'Indoor Stadium', location: 'New York',
    background: 'url("https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1530") center/cover',
    floorColor: '#8B4513', threePointColor: '#1a1a4e', crowdColor: 'rgba(100,100,255,0.2)', unlocked: false, price: 10000
  },
  {
    id: 'street', name: 'Street Court', location: 'Harlem',
    background: 'url("https://images.unsplash.com/photo-1574457542968-6e6d1a36a2f4?q=80&w=1530") center/cover',
    floorColor: '#666666', threePointColor: '#cc0000', crowdColor: 'rgba(255,100,100,0.2)', unlocked: false, price: 7500
  },
  {
    id: 'sunset', name: 'Sunset Arena', location: 'Los Angeles',
    background: 'url("https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1530") center/cover',
    floorColor: '#D2691E', threePointColor: '#9370DB', crowdColor: 'rgba(200,100,255,0.2)', unlocked: false, price: 15000
  },
  {
    id: 'winter', name: 'Winter Dome', location: 'Chicago',
    background: 'url("https://images.unsplash.com/photo-1517292987719-0369a794ec0f?q=80&w=1530") center/cover',
    floorColor: '#B0C4DE', threePointColor: '#000080', crowdColor: 'rgba(200,200,255,0.2)', unlocked: false, price: 12000
  },
  {
    id: 'tokyo', name: 'Tokyo Tower Court', location: 'Tokyo',
    background: 'url("https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1530") center/cover',
    floorColor: '#FF69B4', threePointColor: '#4B0082', crowdColor: 'rgba(255,100,200,0.2)', unlocked: false, price: 20000
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'court_beach', name: 'Beach Court', description: 'Play under the sun in Miami', type: 'court', price: 5000, currency: 'coins', image: '', unlocked: false },
  { id: 'court_indoor', name: 'Indoor Stadium', description: 'Professional indoor arena', type: 'court', price: 10000, currency: 'coins', image: '', unlocked: false },
  { id: 'court_street', name: 'Street Court', description: 'Classic street basketball', type: 'court', price: 7500, currency: 'coins', image: '', unlocked: false },
  { id: 'court_sunset', name: 'Sunset Arena', description: 'Magical sunset vibes', type: 'court', price: 15000, currency: 'coins', image: '', unlocked: false },
  { id: 'court_winter', name: 'Winter Dome', description: 'Snow-covered indoor court', type: 'court', price: 12000, currency: 'coins', image: '', unlocked: false },
  { id: 'court_tokyo', name: 'Tokyo Tower Court', description: 'Neon-lit Tokyo arena', type: 'court', price: 20000, currency: 'coins', image: '', unlocked: false },
  { id: 'card_legend', name: 'Legendary Player Card', description: 'Get a legendary player for your collection', type: 'playerCard', price: 500, currency: 'gems', image: '', unlocked: false },
  { id: 'card_epic', name: 'Epic Player Card', description: 'Unlock an epic player card', type: 'playerCard', price: 200, currency: 'gems', image: '', unlocked: false },
  { id: 'booster_xp', name: 'XP Booster x2', description: 'Double XP for 1 hour', type: 'booster', price: 100, currency: 'gems', image: '', unlocked: false, effect: 'xp_boost' },
  { id: 'booster_coin', name: 'Coin Booster x2', description: 'Double coins for 1 hour', type: 'booster', price: 80, currency: 'gems', image: '', unlocked: false, effect: 'coin_boost' },
  { id: 'cosmetic_crown', name: 'Gold Crown', description: 'A royal crown for your player', type: 'cosmetic', price: 1000, currency: 'gems', image: '', unlocked: false },
  { id: 'cosmetic_headband', name: 'Legendary Headband', description: 'Stylish headband with swag', type: 'cosmetic', price: 300, currency: 'gems', image: '', unlocked: false },
  { id: 'ball_gold', name: 'Golden Ball', description: 'Shiny golden basketball', type: 'ball', price: 8000, currency: 'coins', image: '', unlocked: false },
  { id: 'ball_fire', name: 'Fire Ball', description: 'Basketball on fire!', type: 'ball', price: 12000, currency: 'coins', image: '', unlocked: false },
  { id: 'ball_galaxy', name: 'Galaxy Ball', description: 'Space-themed basketball', type: 'ball', price: 15000, currency: 'coins', image: '', unlocked: false },
];

export const SEASONS: Season[] = [
  {
    id: 1, name: 'Rising Stars', tier: 'Bronze',
    startDate: Date.now() - 86400000 * 7, endDate: Date.now() + 86400000 * 23,
    completed: false,
    rewards: [
      { level: 1, xpRequired: 0, rewardType: 'coins', rewardName: '100 Coins', rewardAmount: 100, claimed: false },
      { level: 2, xpRequired: 500, rewardType: 'cosmetic', rewardName: 'Bronze Headband', rewardAmount: 1, claimed: false },
      { level: 3, xpRequired: 1200, rewardType: 'coins', rewardName: '250 Coins', rewardAmount: 250, claimed: false },
      { level: 4, xpRequired: 2000, rewardType: 'booster', rewardName: 'XP Booster', rewardAmount: 1, claimed: false },
      { level: 5, xpRequired: 3000, rewardType: 'playerCard', rewardName: 'Rare Player Card', rewardAmount: 1, claimed: false },
      { level: 6, xpRequired: 4500, rewardType: 'gems', rewardName: '50 Gems', rewardAmount: 50, claimed: false },
      { level: 7, xpRequired: 6000, rewardType: 'coins', rewardName: '500 Coins', rewardAmount: 500, claimed: false },
      { level: 8, xpRequired: 8000, rewardType: 'cosmetic', rewardName: 'Silver Arm Sleeve', rewardAmount: 1, claimed: false },
      { level: 9, xpRequired: 10000, rewardType: 'gems', rewardName: '100 Gems', rewardAmount: 100, claimed: false },
      { level: 10, xpRequired: 12500, rewardType: 'court', rewardName: 'Beach Court', rewardAmount: 1, claimed: false },
    ]
  },
  {
    id: 2, name: 'All-Star Ascent', tier: 'Silver',
    startDate: Date.now() + 86400000 * 24, endDate: Date.now() + 86400000 * 54,
    completed: false,
    rewards: [
      { level: 1, xpRequired: 0, rewardType: 'coins', rewardName: '200 Coins', rewardAmount: 200, claimed: false },
      { level: 2, xpRequired: 800, rewardType: 'gems', rewardName: '30 Gems', rewardAmount: 30, claimed: false },
      { level: 3, xpRequired: 1800, rewardType: 'cosmetic', rewardName: 'Silver Wristband', rewardAmount: 1, claimed: false },
      { level: 4, xpRequired: 3000, rewardType: 'booster', rewardName: 'Coin Booster', rewardAmount: 1, claimed: false },
      { level: 5, xpRequired: 5000, rewardType: 'playerCard', rewardName: 'Epic Player Card', rewardAmount: 1, claimed: false },
      { level: 6, xpRequired: 7000, rewardType: 'coins', rewardName: '750 Coins', rewardAmount: 750, claimed: false },
      { level: 7, xpRequired: 9500, rewardType: 'gems', rewardName: '80 Gems', rewardAmount: 80, claimed: false },
      { level: 8, xpRequired: 12000, rewardType: 'cosmetic', rewardName: 'Gold Chain', rewardAmount: 1, claimed: false },
      { level: 9, xpRequired: 15000, rewardType: 'ball', rewardName: 'Golden Ball', rewardAmount: 1, claimed: false },
      { level: 10, xpRequired: 18500, rewardType: 'court', rewardName: 'Street Court', rewardAmount: 1, claimed: false },
    ]
  }
];

export const OBJECTIVES: Objective[] = [
  {
    id: 'daily1', title: 'Score a Bucket', description: 'Score 2 points in a game',
    type: 'daily', requirement: 1, progress: 0, completed: false, claimed: false,
    reward: { type: 'coins', amount: 50 }
  },
  {
    id: 'daily2', title: 'Win a Game', description: 'Win a match against any team',
    type: 'daily', requirement: 1, progress: 0, completed: false, claimed: false,
    reward: { type: 'coins', amount: 100 }
  },
  {
    id: 'daily3', title: 'Hit a 3-Pointer', description: 'Score from beyond the arc',
    type: 'daily', requirement: 1, progress: 0, completed: false, claimed: false,
    reward: { type: 'gems', amount: 10 }
  },
  {
    id: 'daily4', title: 'Play 3 Games', description: 'Complete 3 matches',
    type: 'daily', requirement: 3, progress: 0, completed: false, claimed: false,
    reward: { type: 'xp', amount: 200 }
  },
  {
    id: 'weekly1', title: 'Win 5 Games', description: 'Win 5 matches this week',
    type: 'weekly', requirement: 5, progress: 0, completed: false, claimed: false,
    reward: { type: 'coins', amount: 500 }
  },
  {
    id: 'weekly2', title: 'Score 50 Points', description: 'Score 50 total points',
    type: 'weekly', requirement: 50, progress: 0, completed: false, claimed: false,
    reward: { type: 'gems', amount: 50 }
  },
  {
    id: 'weekly3', title: '10 Steals', description: 'Get 10 steals in matches',
    type: 'weekly', requirement: 10, progress: 0, completed: false, claimed: false,
    reward: { type: 'xp', amount: 1000 }
  },
  {
    id: 'season1', title: 'Season Champion', description: 'Win the season championship',
    type: 'season', requirement: 1, progress: 0, completed: false, claimed: false,
    reward: { type: 'gems', amount: 200 }
  },
  {
    id: 'season2', title: '100 Games', description: 'Play 100 total games',
    type: 'season', requirement: 100, progress: 0, completed: false, claimed: false,
    reward: { type: 'cosmetic', amount: 1 }
  },
  {
    id: 'season3', title: 'Max Level Player', description: 'Reach level 50 with your player',
    type: 'season', requirement: 50, progress: 0, completed: false, claimed: false,
    reward: { type: 'playerCard', amount: 1 }
  },
];

export const TRAINING_DRILLS: TrainingDrill[] = [
  { id: 'drill1', name: 'Free Throws', description: 'Practice your free throw shooting', statBoosted: 'shooting', duration: 30, xpReward: 100, difficulty: 'easy', unlocked: true },
  { id: 'drill2', name: 'Sprint Drills', description: 'Improve your court speed', statBoosted: 'speed', duration: 45, xpReward: 150, difficulty: 'easy', unlocked: true },
  { id: 'drill3', name: 'Defensive Slides', description: 'Master defensive footwork', statBoosted: 'defense', duration: 45, xpReward: 150, difficulty: 'easy', unlocked: true },
  { id: 'drill4', name: 'Crossover Academy', description: 'Learn advanced dribbling moves', statBoosted: 'dribbling', duration: 60, xpReward: 250, difficulty: 'medium', unlocked: false },
  { id: 'drill5', name: 'Three-Point Contest', description: 'Shoot 100 three pointers', statBoosted: 'shooting', duration: 90, xpReward: 400, difficulty: 'medium', unlocked: false },
  { id: 'drill6', name: 'Weight Room', description: 'Build strength in the gym', statBoosted: 'strength', duration: 60, xpReward: 200, difficulty: 'medium', unlocked: false },
  { id: 'drill7', name: 'Vertical Jump', description: 'Increase your vertical leap', statBoosted: 'vertical', duration: 45, xpReward: 200, difficulty: 'easy', unlocked: true },
  { id: 'drill8', name: 'Marathon Run', description: 'Build endurance for the game', statBoosted: 'stamina', duration: 120, xpReward: 500, difficulty: 'hard', unlocked: false },
  { id: 'drill9', name: 'Elite Camp', description: 'Intensive all-around training', statBoosted: 'overall', duration: 180, xpReward: 1000, difficulty: 'hard', unlocked: false },
  { id: 'drill10', name: 'Potential Unleashed', description: 'Unlock hidden potential', statBoosted: 'potential', duration: 300, xpReward: 2000, difficulty: 'hard', unlocked: false },
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  { id: 'card_curry', name: 'Stephen Curry', description: 'The greatest shooter ever', type: 'playerCard', rarity: 'legendary', obtained: false, image: '🏀' },
  { id: 'card_lebron', name: 'LeBron James', description: 'The King', type: 'playerCard', rarity: 'legendary', obtained: false, image: '👑' },
  { id: 'card_giannis', name: 'Giannis Antetokounmpo', description: 'The Greek Freak', type: 'playerCard', rarity: 'epic', obtained: false, image: '🦌' },
  { id: 'card_jokic', name: 'Nikola Jokic', description: 'The Joker', type: 'playerCard', rarity: 'epic', obtained: false, image: '🐴' },
  { id: 'card_tatum', name: 'Jayson Tatum', description: 'The Boston star', type: 'playerCard', rarity: 'epic', obtained: false, image: '🍀' },
  { id: 'card_luka', name: 'Luka Doncic', description: 'Luka Magic', type: 'playerCard', rarity: 'epic', obtained: false, image: '⭐' },
  { id: 'team_lakers', name: 'LA Lakers', description: 'Purple and Gold legacy', type: 'team', rarity: 'legendary', obtained: false, image: '👑' },
  { id: 'team_celtics', name: 'Boston Celtics', description: 'The original dynasty', type: 'team', rarity: 'legendary', obtained: false, image: '🍀' },
  { id: 'team_warriors', name: 'Golden State Warriors', description: 'The modern dynasty', type: 'team', rarity: 'epic', obtained: false, image: '🌉' },
  { id: 'trophy_championship', name: 'NBA Championship Trophy', description: 'The ultimate prize', type: 'trophy', rarity: 'legendary', obtained: false, image: '🏆' },
  { id: 'trophy_mvp', name: 'MVP Trophy', description: 'Most Valuable Player', type: 'trophy', rarity: 'epic', obtained: false, image: '🏅' },
  { id: 'trophy_rookie', name: 'Rookie of the Year', description: 'Best rookie award', type: 'trophy', rarity: 'rare', obtained: false, image: '🌟' },
  { id: 'ball_og', name: 'Classic Orange Ball', description: 'The original basketball', type: 'basketball', rarity: 'common', obtained: true, image: '🏀' },
  { id: 'ball_gold', name: 'Gold Edition Ball', description: 'Limited edition gold ball', type: 'basketball', rarity: 'epic', obtained: false, image: '🏀' },
  { id: 'jersey_classic', name: 'Classic Jersey', description: 'Throwback design', type: 'jersey', rarity: 'rare', obtained: false, image: '👕' },
  { id: 'jersey_allstar', name: 'All-Star Jersey', description: 'All-star game edition', type: 'jersey', rarity: 'epic', obtained: false, image: '👕' },
];