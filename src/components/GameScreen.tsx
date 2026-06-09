import React, { useEffect, useRef, useState } from 'react';
import { useGame } from '../store/GameContext';
import { Player, BallState, COURT_DIMENSIONS } from '../types/game';
import { AI_TEAM } from '../data/teams';
import confetti from 'canvas-confetti';

const D = COURT_DIMENSIONS;
const CENTER_X = (D.COURT_LEFT + D.COURT_RIGHT) / 2;
const CENTER_Y = D.HALF_COURT_Y;

// ====== BUILT-IN AUDIO ======
let audioCtx: AudioContext | null = null;
let musicIntervalId: number | null = null;
let musicPlaying = false;
let mNoteIdx = 0;

function initAC() {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(f: number, t: OscillatorType, d: number, v: number) {
  try {
    const c = initAC();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = t;
    o.frequency.setValueAtTime(f, c.currentTime);
    g.gain.setValueAtTime(v, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + d);
  } catch (_) {}
}

function sfxSwish() { tone(800, 'sine', 0.15, 0.12); }
function sfxBounce() { tone(180, 'sine', 0.07, 0.05); }
function sfxWhistle() { tone(950, 'sine', 0.35, 0.1); tone(1150, 'sine', 0.3, 0.07); }
function sfxBuzzer() { tone(120, 'square', 0.7, 0.08); }
function sfxCheer() {
  try {
    const c = initAC();
    const sz = c.sampleRate * 0.7;
    const buf = c.createBuffer(1, sz, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < sz; i++) {
      const t = i / c.sampleRate;
      const e = Math.min(t / 0.08, 1) * Math.max(0, 1 - (t - 0.25) / 0.45);
      d[i] = (Math.random() * 2 - 1) * e * 0.12;
    }
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 350;
    src.connect(f); f.connect(c.destination); src.start();
  } catch (_) {}
}

// Full basketball song melody
const MELODY = [
  196, 220, 261.63, 293.66, 329.63, 392, 329.63, 293.66,
  261.63, 220, 196, 220, 261.63, 293.66, 261.63, 196,
  261.63, 293.66, 329.63, 392, 440, 392, 329.63, 293.66,
  261.63, 196, 220, 261.63, 293.66, 329.63, 293.66, 261.63
];

function startMusic(vol: number) {
  if (musicPlaying) return;
  try {
    const c = initAC();
    mNoteIdx = 0;
    musicIntervalId = window.setInterval(() => {
      if (c.state === 'suspended') c.resume();
      // Play two notes together for chord effect
      const n1 = MELODY[mNoteIdx % MELODY.length];
      const n2 = MELODY[(mNoteIdx + 2) % MELODY.length] * 0.5;
      const o1 = c.createOscillator();
      const o2 = c.createOscillator();
      const g1 = c.createGain();
      const g2 = c.createGain();
      o1.type = 'triangle'; o1.frequency.value = n1;
      o2.type = 'sine'; o2.frequency.value = n2;
      const v = vol * 0.08;
      g1.gain.setValueAtTime(v, c.currentTime);
      g1.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.45);
      g2.gain.setValueAtTime(v * 0.4, c.currentTime);
      g2.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.45);
      o1.connect(g1); g1.connect(c.destination);
      o2.connect(g2); g2.connect(c.destination);
      o1.start(); o1.stop(c.currentTime + 0.45);
      o2.start(); o2.stop(c.currentTime + 0.45);
      mNoteIdx++;
    }, 450);
    musicPlaying = true;
  } catch (_) {}
}

function stopMusic() {
  if (musicIntervalId) { clearInterval(musicIntervalId); musicIntervalId = null; }
  musicPlaying = false;
}

// ====== COMPONENT ======
export const GameScreen: React.FC = () => {
  const { state: gs, endGame, setScreen, addCoins, addXp } = useGame();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'tipoff' | 'playing' | 'paused' | 'gameOver'>('tipoff');
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);
  const [clock, setClock] = useState(120);
  const [commentary, setCommentary] = useState('Tip-off!');
  const [gameOver, setGameOver] = useState(false);
  const [tipMsg, setTipMsg] = useState('Referee tosses the ball!');

  // Joystick state
  const [joyThumb, setJoyThumb] = useState({ x: 0, y: 0 });
  const [joyTouching, setJoyTouching] = useState(false);
  const joyOrigin = useRef({ x: 0, y: 0 });
  const joyVec = useRef({ x: 0, y: 0 });

  // Sprint
  const [sprintOn, setSprint] = useState(false);

  // Action refs
  const actShoot = useRef(false);
  const actPass = useRef(false);
  const actSteal = useRef(false);
  const actBlock = useRef(false);
  const actSprint = useRef(false);
  const isPaused = useRef(false);
  const keys = useRef(new Set<string>());

  // Game refs
  const players = useRef<Player[]>([]);
  const ball = useRef<BallState>({ x: CENTER_X, y: CENTER_Y, vx: 0, vy: 0, radius: 11, held: true, heldBy: null });
  const lastTime = useRef(0);
  const userRef = useRef<Player | null>(null);
  const tipTimer = useRef(0);

  // Music
  useEffect(() => {
    startMusic(gs.settings.musicVolume / 100);
    return () => stopMusic();
  }, []);

  // Init players
  useEffect(() => {
    const u: Player = {
      ...gs.userPlayer, x: D.HOME_RIM_X - 20, y: D.HOME_RIM_Y - 20, stamina: 100,
      state: 'offense', isAI: false, isUser: true, teamSide: 'home', color: '#FFD700', hasBall: false, fouls: 0
    };
    userRef.current = u;

    const mates: Player[] = [
      { id: 2, firstName: 'Chris', lastName: 'Paul', number: 3, position: 'PG' as const, team: 'Hawks', ratings: { overall: 80, speed: 72, shooting: 78, defense: 70, dribbling: 75, stamina: 80, strength: 65, vertical: 68, potential: 78 }, xp: 0, level: 1, gamesPlayed: 0, injury: false, height: 72, weight: 175, skinTone: '#8d5524', hairStyle: 'short', hairColor: '#000', x: CENTER_X - 60, y: CENTER_Y - 20, vx: 0, vy: 0, stamina: 100, state: 'offense', isAI: true, isUser: false, color: '#1a4e95', teamSide: 'home', hasBall: false, fouls: 0 },
      { id: 3, firstName: 'Klay', lastName: 'Thompson', number: 11, position: 'SG' as const, team: 'Hawks', ratings: { overall: 82, speed: 76, shooting: 84, defense: 72, dribbling: 70, stamina: 80, strength: 60, vertical: 72, potential: 78 }, xp: 0, level: 1, gamesPlayed: 0, injury: false, height: 77, weight: 215, skinTone: '#c68642', hairStyle: 'short', hairColor: '#1a1a1a', x: CENTER_X - 70, y: CENTER_Y - 40, vx: 0, vy: 0, stamina: 100, state: 'offense', isAI: true, isUser: false, color: '#1a4e95', teamSide: 'home', hasBall: false, fouls: 0 },
      { id: 4, firstName: 'Kevin', lastName: 'Love', number: 42, position: 'PF' as const, team: 'Hawks', ratings: { overall: 78, speed: 60, shooting: 78, defense: 65, dribbling: 55, stamina: 70, strength: 78, vertical: 65, potential: 70 }, xp: 0, level: 1, gamesPlayed: 0, injury: false, height: 80, weight: 251, skinTone: '#f1c27d', hairStyle: 'short', hairColor: '#8B4513', x: CENTER_X - 50, y: CENTER_Y - 30, vx: 0, vy: 0, stamina: 100, state: 'offense', isAI: true, isUser: false, color: '#1a4e95', teamSide: 'home', hasBall: false, fouls: 0 },
    ];

    const aiOpps: Player[] = AI_TEAM.players.slice(0, 5).map((p, i) => ({
      ...p, x: CENTER_X + 30 + (i - 2) * 55, y: CENTER_Y - 10 + i * 10,
      stamina: 100, state: 'defense', teamSide: 'away' as const, color: '#ff4444', hasBall: false, fouls: 0
    }));

    players.current = [u, ...mates, ...aiOpps];
    ball.current.held = true; ball.current.heldBy = -1;
    ball.current.x = CENTER_X; ball.current.y = CENTER_Y - 20;

    setTimeout(() => {
      setTipMsg('Go get the ball!');
      setTimeout(() => {
        ball.current.held = false;
        ball.current.vx = (Math.random() - 0.5) * 4;
        ball.current.vy = (Math.random() - 0.5) * 2 - 3;
        setCommentary('Ball is live!');
        setPhase('playing');
      }, 1500);
    }, 1000);
  }, []);

  // Clock
  useEffect(() => {
    if (phase !== 'playing' || gameOver) return;
    const t = setInterval(() => {
      setClock(c => {
        if (c <= 1) { setGameOver(true); setPhase('gameOver'); sfxBuzzer(); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, gameOver]);

  // Keyboard
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current.add(e.key.toLowerCase());
      if (e.key === 'Escape') setPhase(p => p === 'paused' ? 'playing' : 'paused');
      if (e.key === 'Enter') actShoot.current = true;
      if (e.key === ' ') actSteal.current = true;
      if (e.key === 'e') actPass.current = true;
      if (e.key === 'q') actBlock.current = true;
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  // Sync paused
  useEffect(() => { isPaused.current = phase === 'paused'; }, [phase]);
  useEffect(() => { actSprint.current = sprintOn; }, [sprintOn]);

  // ====== JOYSTICK ======
  const joyDown = (e: React.PointerEvent) => {
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    joyOrigin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setJoyTouching(true);
  };
  const joyMove = (e: React.PointerEvent) => {
    if (!joyTouching) return;
    e.preventDefault();
    const ox = joyOrigin.current.x, oy = joyOrigin.current.y;
    const dx = e.clientX - ox, dy = e.clientY - oy;
    const max = 30;
    const dist = Math.hypot(dx, dy);
    if (dist > max) { joyVec.current = { x: dx / dist, y: dy / dist }; setJoyThumb({ x: (dx / dist) * max, y: (dy / dist) * max }); }
    else { joyVec.current = { x: dx / max, y: dy / max }; setJoyThumb({ x: dx, y: dy }); }
  };
  const joyUp = (e: React.PointerEvent) => {
    e.preventDefault();
    setJoyTouching(false); setJoyThumb({ x: 0, y: 0 }); joyVec.current = { x: 0, y: 0 };
  };

  // ====== BUTTON HELPERS (use onPointerDown for fastest response) ======
  const btnDown = (ref: React.MutableRefObject<boolean>) => (e: React.PointerEvent) => { e.preventDefault(); ref.current = true; };

  // ====== GAME LOOP ======
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;

    const loop = (time: number) => {
      const p = players.current;
      const b = ball.current;
      const user = p.find(x => x.isUser)!;
      const active = phase === 'playing' && !isPaused.current && !gameOver;

      if (active) {
        // ====== MOVEMENT ======
        let dx = joyVec.current.x, dy = joyVec.current.y;
        if (keys.current.has('w') || keys.current.has('arrowup')) dy = -1;
        if (keys.current.has('s') || keys.current.has('arrowdown')) dy = 1;
        if (keys.current.has('a') || keys.current.has('arrowleft')) dx = -1;
        if (keys.current.has('d') || keys.current.has('arrowright')) dx = 1;

        const sp = 4.5 * (actSprint.current ? 1.6 : 1);
        if (dx !== 0 || dy !== 0) {
          const l = Math.hypot(dx, dy);
          user.x += (dx / l) * sp;
          user.y += (dy / l) * sp;
          user.stamina = Math.max(0, user.stamina - 0.15);
        } else user.stamina = Math.min(100, user.stamina + 0.2);

        user.x = Math.max(D.COURT_LEFT + 15, Math.min(D.COURT_RIGHT - 15, user.x));
        user.y = Math.max(D.COURT_TOP + 15, Math.min(D.COURT_BOTTOM - 15, user.y));

        // Dribble
        if (b.held && b.heldBy === user.id) {
          b.x = user.x + 10 + Math.sin(time / 75) * 4;
          b.y = user.y - 6 + Math.abs(Math.sin(time / 55)) * 7;
          user.hasBall = true;
        }

        // ====== SHOOT (toward AWAY basket at top - opponent's basket) ======
        if (actShoot.current && b.held && b.heldBy === user.id) {
          const dxb = D.AWAY_RIM_X - user.x, dyb = D.AWAY_RIM_Y - user.y - 35;
          const dist = Math.hypot(dxb, dyb) || 1;
          const pwr = Math.min(1, dist / 380) * 13;
          b.vx = (dxb / dist) * pwr + (Math.random() - 0.5) * 0.6;
          b.vy = (dyb / dist) * pwr - 3.2;
          b.held = false; b.heldBy = null; user.hasBall = false;
          setCommentary(`${user.firstName} shoots!`);
        }

        // ====== PASS ======
        if (actPass.current && b.held && b.heldBy === user.id) {
          const mates = p.filter(x => x.teamSide === 'home' && x.id !== user.id);
          if (mates.length > 0) {
            const tgt = mates.reduce((a, c) => Math.hypot(c.x - user.x, c.y - user.y) < Math.hypot(a.x - user.x, a.y - user.y) ? c : a);
            b.vx = (tgt.x - user.x) * 0.035;
            b.vy = (tgt.y - user.y) * 0.035 - 1.8;
            b.held = false; b.heldBy = null; user.hasBall = false;
            setCommentary(`Pass to ${tgt.firstName}!`);
          }
        }

        // ====== STEAL ======
        if (actSteal.current) {
          const opp = p.find(x => x.teamSide !== user.teamSide && b.heldBy === x.id);
          if (opp && Math.hypot(opp.x - user.x, opp.y - user.y) < 45 && Math.random() < 0.25) {
            b.held = true; b.heldBy = user.id; user.hasBall = true; opp.hasBall = false;
            setCommentary(`STEAL!`);
          }
        }

        // ====== BLOCK ======
        if (actBlock.current && !b.held) {
          if (Math.hypot(b.x - user.x, b.y - user.y) < 55 && Math.random() < 0.2) {
            b.vx = -b.vx * 0.4; b.vy = -b.vy * 0.25 + 0.8;
            setCommentary('BLOCKED!');
          }
        }

        // Reset all action flags
        actShoot.current = false;
        actPass.current = false;
        actSteal.current = false;
        actBlock.current = false;

        // ====== AI TEAMMATES ======
        p.forEach(p2 => {
          if (!p2.isAI || p2.teamSide !== 'home') return;
          const d = Math.hypot(user.x - p2.x, user.y - p2.y);
          if (d > 70) { p2.x += (user.x - 100 - p2.x) * 0.025; p2.y += (user.y - 40 - p2.y) * 0.025; }
          else { p2.x += (CENTER_X - 80 - p2.x) * 0.01; p2.y += (CENTER_Y - 20 - p2.y) * 0.01; }
        });

        // ====== OPPONENT AI ======
        p.forEach(p2 => {
          if (p2.teamSide !== 'away') return;
          const carrier = p.find(x => b.heldBy === x.id);
          if (carrier && carrier.teamSide === 'home') {
            const dxo = carrier.x - p2.x, dyo = carrier.y - p2.y;
            const dist = Math.hypot(dxo, dyo);
            if (dist > 25) {
              const cs = 0.05 + p2.ratings.speed * 0.005;
              p2.x += (dxo / dist) * cs; p2.y += (dyo / dist) * cs;
            }
            if (dist < 35 && Math.random() < 0.002) {
              b.held = true; b.heldBy = p2.id; p2.hasBall = true; user.hasBall = false;
              setCommentary(`${p2.firstName} steals!`);
            }
          } else {
            const idx = p.filter(x => x.teamSide === 'away').indexOf(p2);
            const tx = CENTER_X + 80 + (idx - 2) * 55, ty = CENTER_Y + 20;
            p2.x += (tx - p2.x) * 0.015; p2.y += (ty - p2.y) * 0.015;
          }
          p2.x = Math.max(D.COURT_LEFT + 10, Math.min(D.COURT_RIGHT - 10, p2.x));
          p2.y = Math.max(D.COURT_TOP + 10, Math.min(D.COURT_BOTTOM - 10, p2.y));
        });

        // ====== BALL PHYSICS ======
        if (!b.held) {
          b.vy += 0.48;
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= 0.997;

          // Wall bounces with proper restitution - NO getting stuck!
          if (b.x < D.COURT_LEFT + b.radius) { b.x = D.COURT_LEFT + b.radius; b.vx = Math.abs(b.vx) * 0.6; sfxBounce(); }
          if (b.x > D.COURT_RIGHT - b.radius) { b.x = D.COURT_RIGHT - b.radius; b.vx = -Math.abs(b.vx) * 0.6; sfxBounce(); }
          if (b.y > D.COURT_BOTTOM - b.radius) { b.y = D.COURT_BOTTOM - b.radius; b.vy = -Math.abs(b.vy) * 0.35 - 1; sfxBounce(); }
          if (b.y < D.COURT_TOP + b.radius) { b.y = D.COURT_TOP + b.radius; b.vy = Math.abs(b.vy) * 0.35 + 1; sfxBounce(); }

          // Speed limit - prevent ball from going too fast
          const maxv = 15;
          if (Math.abs(b.vx) > maxv) b.vx = Math.sign(b.vx) * maxv;
          if (Math.abs(b.vy) > maxv) b.vy = Math.sign(b.vy) * maxv;

          // SCORE AWAY BASKET (top) - USER scores here
          const ad = Math.hypot(b.x - D.AWAY_RIM_X, b.y - D.AWAY_RIM_Y);
          if (ad < 26 && b.vy < -0.5 && b.y > D.AWAY_RIM_Y - 10) {
            const three = Math.abs(b.x - D.AWAY_RIM_X) > 170;
            const pts = three ? 3 : 2;
            setHomeScore(s => s + pts);
            setCommentary(`SCORE! +${pts}! ${three ? 'Three-pointer!' : ''}`);
            sfxSwish(); sfxCheer();
            confetti({ particleCount: 80, spread: 60, origin: { y: 0.3 }, colors: ['#FFD700', '#FF6B00'] });
            doTipOff();
            return;
          }

          // SCORE HOME BASKET (bottom) - OPPONENT scores here
          const hd = Math.hypot(b.x - D.HOME_RIM_X, b.y - D.HOME_RIM_Y);
          if (hd < 26 && b.vy > 0.5 && b.y < D.HOME_RIM_Y + 10) {
            setAwayScore(s => s + 2);
            setCommentary('Opponent scores! +2');
            sfxBounce();
            doTipOff();
            return;
          }

          // Pick up ball
          p.forEach(p2 => {
            const d = Math.hypot(b.x - p2.x, b.y - p2.y);
            if (d < 26 && !b.held && Math.abs(b.vy) < 2.5) {
              b.held = true; b.heldBy = p2.id; p2.hasBall = true;
              if (p2.teamSide === 'home') user.hasBall = true; else user.hasBall = false;
            }
          });
        }

        // AI shooting
        const aiBall = p.find(x => x.isAI && x.teamSide === 'away' && b.heldBy === x.id);
        if (aiBall && Math.hypot(aiBall.x - D.HOME_RIM_X, aiBall.y - D.HOME_RIM_Y) < 180 && Math.random() < 0.004) {
          b.vx = (D.HOME_RIM_X - aiBall.x) * 0.045; b.vy = (D.HOME_RIM_Y - aiBall.y) * 0.045 - 1.8;
          b.held = false; b.heldBy = null; aiBall.hasBall = false;
          setCommentary(`${aiBall.firstName} shoots!`);
        }
      }

      // ====== RENDER ======
      ctx.clearRect(0, 0, D.WIDTH, D.HEIGHT);

      // Background with glow
      const bg = ctx.createRadialGradient(D.WIDTH / 2, D.HEIGHT / 2, 100, D.WIDTH / 2, D.HEIGHT / 2, 500);
      bg.addColorStop(0, '#1a1a3e'); bg.addColorStop(0.5, '#111133'); bg.addColorStop(1, '#08081c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, D.WIDTH, D.HEIGHT);

      // Crowd
      for (let i = 0; i < 30; i++) {
        const x = 15 + i * 42 + Math.sin((time || 0) / 900 + i) * 2;
        const clrs = ['#ff4444', '#4444ff', '#44ff44', '#ffff44'];
        for (const cy of [6, D.HEIGHT - 4]) {
          ctx.fillStyle = clrs[(i + Math.floor((time || 0) / 400)) % 4];
          ctx.beginPath(); ctx.arc(x, cy, 5, 0, Math.PI); ctx.fill();
          ctx.fillStyle = '#ffdbac';
          ctx.beginPath(); ctx.arc(x, cy - 2, 2.5, 0, Math.PI); ctx.fill();
        }
      }

      // Court floor
      ctx.fillStyle = '#C4732E';
      ctx.fillRect(D.COURT_LEFT, D.COURT_TOP, D.COURT_RIGHT - D.COURT_LEFT, D.COURT_BOTTOM - D.COURT_TOP);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.strokeRect(D.COURT_LEFT, D.COURT_TOP, D.COURT_RIGHT - D.COURT_LEFT, D.COURT_BOTTOM - D.COURT_TOP);
      ctx.beginPath(); ctx.moveTo(D.COURT_LEFT, D.HALF_COURT_Y); ctx.lineTo(D.COURT_RIGHT, D.HALF_COURT_Y); ctx.stroke();
      ctx.beginPath(); ctx.arc(CENTER_X, CENTER_Y, 45, 0, Math.PI * 2); ctx.stroke();

      // Baskets
      drawBasket(ctx, D.HOME_RIM_X, D.HOME_RIM_Y, '#FFD700');
      ctx.beginPath(); ctx.arc(D.HOME_RIM_X, D.HOME_RIM_Y, 150, Math.PI, 0); ctx.strokeStyle = 'rgba(255,215,0,0.15)'; ctx.stroke();
      drawBasket(ctx, D.AWAY_RIM_X, D.AWAY_RIM_Y, '#ff4444');

      // Players
      p.sort((a, b) => a.y - b.y);
      p.forEach(pl => {
        const skin = pl.skinTone || '#e0ac69';
        const sz = pl.teamSide === 'home' ? 14 : 12;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(pl.x, pl.y + 20, sz, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pl.color;
        ctx.beginPath(); ctx.roundRect(pl.x - sz, pl.y - 10, sz * 2, 28, 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = `bold ${sz * 0.55}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`${pl.number}`, pl.x, pl.y + 3);
        ctx.fillStyle = skin; ctx.fillRect(pl.x - sz - 2, pl.y - 6, 2, 14); ctx.fillRect(pl.x + sz, pl.y - 6, 2, 14);
        ctx.fillStyle = '#222'; ctx.fillRect(pl.x - sz / 2, pl.y + 18, 4, 9); ctx.fillRect(pl.x + sz / 2 - 4, pl.y + 18, 4, 9);
        ctx.beginPath(); ctx.arc(pl.x, pl.y - 17, 9, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 0.3; ctx.stroke();
        ctx.fillStyle = '#333';
        ctx.beginPath(); ctx.arc(pl.x - 2.5, pl.y - 19, 1.2, 0, Math.PI * 2); ctx.arc(pl.x + 2.5, pl.y - 19, 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(pl.x, pl.y - 14.5, 2, 0.1, Math.PI - 0.1); ctx.strokeStyle = '#333'; ctx.lineWidth = 0.4; ctx.stroke();
        if (pl.hairStyle !== 'bald') { ctx.fillStyle = pl.hairColor || '#1a1a1a'; ctx.beginPath(); ctx.arc(pl.x, pl.y - 21, 10, Math.PI, 0); ctx.fill(); }
        const sc = pl.stamina > 50 ? '#0f0' : pl.stamina > 25 ? '#FFD700' : '#f44';
        ctx.fillStyle = '#333'; ctx.fillRect(pl.x - 14, pl.y + 28, 28, 2.5); ctx.fillStyle = sc; ctx.fillRect(pl.x - 14, pl.y + 28, 28 * (pl.stamina / 100), 2.5);
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(pl.x - 16, pl.y - 32, 32, 9);
        ctx.fillStyle = '#fff'; ctx.font = '5px Arial'; ctx.textAlign = 'center'; ctx.fillText(pl.firstName, pl.x, pl.y - 25);
        if (pl.isUser) { ctx.fillStyle = '#FFD700'; ctx.font = '9px Arial'; ctx.fillText('▼', pl.x, pl.y - 36); }
        if (pl.hasBall && b.held) { ctx.font = '10px Arial'; ctx.fillText('🏀', pl.x + 16, pl.y - 10); }
      });

      // Ball
      if (!b.held) {
        const g = ctx.createRadialGradient(b.x - 2, b.y - 2, 1, b.x, b.y, b.radius);
        g.addColorStop(0, '#ff6600'); g.addColorStop(0.5, '#cc5500'); g.addColorStop(1, '#8B3A00');
        ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = '#555'; ctx.lineWidth = 0.8; ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(b.x - b.radius, b.y); ctx.lineTo(b.x + b.radius, b.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(b.x, b.y - b.radius); ctx.lineTo(b.x, b.y + b.radius); ctx.stroke();
      }

      // Ref - moves all over court
      const refX = CENTER_X + Math.sin((time || 0) / 3000) * 200;
      const refY = CENTER_Y + Math.cos((time || 0) / 2500) * 100;
      ctx.fillStyle = '#444'; ctx.fillRect(refX - 4, refY - 6, 8, 16);
      ctx.fillStyle = '#fff'; ctx.fillRect(refX - 4, refY - 2, 8, 2); ctx.fillRect(refX - 4, refY + 4, 8, 2);
      ctx.beginPath(); ctx.arc(refX, refY - 12, 5, 0, Math.PI * 2); ctx.fillStyle = '#ffdbac'; ctx.fill();

      // Tip-off message
      if (phase === 'tipoff') {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(0, 0, D.WIDTH, D.HEIGHT);
        ctx.fillStyle = '#FFD700'; ctx.font = 'bold 24px Arial'; ctx.textAlign = 'center';
        ctx.fillText('🏀 TIP-OFF', D.WIDTH / 2, D.HEIGHT / 2 - 10);
        ctx.fillStyle = '#fff'; ctx.font = '14px Arial';
        ctx.fillText(tipMsg, D.WIDTH / 2, D.HEIGHT / 2 + 20);
        ctx.beginPath(); ctx.arc(CENTER_X, CENTER_Y + 20, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,215,0,0.3)'; ctx.fill();
      }

      // Pause overlay
      if (isPaused.current) {
        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(0, 0, D.WIDTH, D.HEIGHT);
        ctx.fillStyle = '#FFD700'; ctx.font = 'bold 36px Arial'; ctx.textAlign = 'center';
        ctx.fillText('⏸ PAUSED', D.WIDTH / 2, D.HEIGHT / 2);
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, gameOver]);

  // ====== TIP-OFF AFTER SCORE ======
  function doTipOff() {
    setPhase('tipoff');
    setTipMsg('Ball goes to center court!');
    const user = players.current.find(x => x.isUser)!;
    // Reset all players to their half
    user.x = D.HOME_RIM_X - 30; user.y = D.HOME_RIM_Y - 30; user.hasBall = false;
    players.current.filter(x => x.isAI && x.teamSide === 'home').forEach((x, i) => {
      x.x = CENTER_X - 80 + (i - 1) * 40; x.y = CENTER_Y - 20 + i * 15; x.hasBall = false;
    });
    players.current.filter(x => x.isAI && x.teamSide === 'away').forEach((x, i) => {
      x.x = CENTER_X + 30 + (i - 2) * 55; x.y = CENTER_Y - 10 + i * 12; x.hasBall = false;
    });
    ball.current.x = CENTER_X; ball.current.y = CENTER_Y - 25;
    ball.current.held = true; ball.current.heldBy = -1; ball.current.vx = 0; ball.current.vy = 0;

    setTimeout(() => {
      setTipMsg('Ref tosses the ball!');
      setTimeout(() => {
        ball.current.held = false;
        ball.current.vx = (Math.random() - 0.5) * 5;
        ball.current.vy = (Math.random() - 0.5) * 3 - 2;
        setCommentary('Ball is live!');
        setPhase('playing');
      }, 1200);
    }, 800);
  }

  const handleGameOver = () => {
    stopMusic();
    const won = homeScore > awayScore;
    endGame(won, homeScore, AI_TEAM.name);
    addCoins(won ? 150 + Math.floor(homeScore * 3) : 30);
    addXp(won ? 300 : 50);
    setScreen('win');
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  const btn: React.CSSProperties = { padding: '12px', borderRadius: '10px', border: 'none', background: '#333', color: '#fff', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', width: '100%' };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#000', touchAction: 'none' }}>
      <canvas ref={canvasRef} width={D.WIDTH} height={D.HEIGHT} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />

      {/* HUD */}
      <div style={{ position: 'absolute', top: 5, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pointerEvents: 'none', zIndex: 10 }}>
        <div style={{ background: 'rgba(0,0,0,0.85)', padding: '5px 12px', borderRadius: 8, border: '1px solid gold' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ textAlign: 'center', width: 40 }}><div style={{ fontSize: '0.45rem', color: '#aaa' }}>YOU</div><div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#FFD700', lineHeight: 1 }}>{homeScore}</div></div>
            <div style={{ textAlign: 'center', borderLeft: '1px solid #444', borderRight: '1px solid #444', padding: '0 6px' }}><div style={{ fontSize: '0.45rem', color: '#f44' }}>Q1</div><div style={{ fontSize: '0.9rem', color: '#fff', fontFamily: 'monospace' }}>{fmt(clock)}</div></div>
            <div style={{ textAlign: 'center', width: 40 }}><div style={{ fontSize: '0.45rem', color: '#aaa' }}>OPP</div><div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#f44', lineHeight: 1 }}>{awayScore}</div></div>
          </div>
        </div>
        <div style={{ pointerEvents: 'auto', cursor: 'pointer', background: 'rgba(0,0,0,0.7)', padding: '4px 7px', borderRadius: 5, color: '#fff', fontSize: '0.8rem' }}
             onPointerDown={(e) => { e.preventDefault(); setPhase(p => p === 'paused' ? 'playing' : 'paused'); }}>⏸</div>
      </div>

      <div style={{ position: 'absolute', top: 55, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.8)', color: '#FFD700', padding: '2px 12px', borderRadius: 10, fontSize: '0.65rem', fontWeight: 'bold', border: '1px solid rgba(255,215,0,0.3)', textAlign: 'center', maxWidth: '55%', pointerEvents: 'none', zIndex: 10 }}>
        {commentary}
      </div>

      {/* Pause Menu */}
      {phase === 'paused' && !gameOver && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <h2 style={{ color: '#FFD700', fontSize: '1.8rem', marginBottom: 15 }}>⏸ PAUSED</h2>
          <button onClick={() => setPhase('playing')} style={{ ...btn, width: 180 }}>▶ RESUME</button>
          <button onClick={() => { stopMusic(); setScreen('mainMenu'); }} style={{ ...btn, width: 180, marginTop: 8, background: '#555' }}>🏠 QUIT</button>
        </div>
      )}

      {/* Game Over */}
      {gameOver && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ fontSize: '3rem' }}>{homeScore > awayScore ? '🏆' : '💪'}</div>
          <h1 style={{ color: homeScore > awayScore ? '#FFD700' : '#f44', fontSize: '1.8rem', margin: '5px 0' }}>{homeScore > awayScore ? 'YOU WIN!' : 'GOOD GAME!'}</h1>
          <div style={{ display: 'flex', gap: 20, padding: '8px 20px', background: 'rgba(255,255,255,0.05)', borderRadius: 10, marginBottom: 12 }}>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '0.5rem', color: '#888' }}>YOU</div><div style={{ fontSize: '1.8rem', color: '#FFD700', fontWeight: 'bold', lineHeight: 1 }}>{homeScore}</div></div>
            <div style={{ fontSize: '1rem', color: '#666', display: 'flex', alignItems: 'center' }}>vs</div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '0.5rem', color: '#888' }}>OPP</div><div style={{ fontSize: '1.8rem', color: '#f44', fontWeight: 'bold', lineHeight: 1 }}>{awayScore}</div></div>
          </div>
          <button onClick={handleGameOver} style={{ ...btn, width: 170, background: 'linear-gradient(135deg, #FFD700, #FF6B00)', color: '#000' }}>CONTINUE</button>
        </div>
      )}

      {/* ===== JOYSTICK - left bottom ===== */}
      <div
        onPointerDown={joyDown}
        onPointerMove={joyMove}
        onPointerUp={joyUp}
        onPointerCancel={joyUp}
        style={{
          position: 'absolute', left: 15, bottom: 15, width: 90, height: 90, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,215,0,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer'
        }}>
        <div style={{
          width: 35, height: 35, borderRadius: '50%',
          background: joyTouching ? 'rgba(255,215,0,0.5)' : 'rgba(255,215,0,0.25)',
          transform: `translate(${joyThumb.x}px, ${joyThumb.y}px)`,
          transition: joyTouching ? 'none' : '0.1s'
        }} />
      </div>

      {/* ===== ACTION BUTTONS ===== */}
      {/* SHOOT - red */}
      <div
        onPointerDown={btnDown(actShoot)}
        style={{
          position: 'absolute', right: 12, bottom: 75, width: 60, height: 60, borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF6B00, #cc3300)', color: '#fff', fontSize: '0.6rem', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(255,0,0,0.4)'
        }}>🏀<br/>SHOOT</div>

      {/* PASS - blue */}
      <div
        onPointerDown={btnDown(actPass)}
        style={{
          position: 'absolute', right: 80, bottom: 75, width: 50, height: 50, borderRadius: '50%',
          background: 'linear-gradient(135deg, #4488ff, #2244aa)', color: '#fff', fontSize: '0.55rem', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,0,255,0.3)'
        }}>🎯<br/>PASS</div>

      {/* STEAL - green */}
      <div
        onPointerDown={btnDown(actSteal)}
        style={{
          position: 'absolute', right: 12, bottom: 140, width: 50, height: 50, borderRadius: '50%',
          background: 'linear-gradient(135deg, #44ff44, #228822)', color: '#fff', fontSize: '0.55rem', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,255,0,0.3)'
        }}>✋<br/>STEAL</div>

      {/* BLOCK - purple */}
      <div
        onPointerDown={btnDown(actBlock)}
        style={{
          position: 'absolute', right: 80, bottom: 140, width: 50, height: 50, borderRadius: '50%',
          background: 'linear-gradient(135deg, #aa55ff, #6633aa)', color: '#fff', fontSize: '0.55rem', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(150,0,255,0.3)'
        }}>🛡️<br/>BLOCK</div>

      {/* SPRINT toggle */}
      <div
        onPointerDown={(e) => { e.preventDefault(); setSprint(s => !s); }}
        style={{
          position: 'absolute', right: 46, bottom: 12, width: 45, height: 45, borderRadius: '50%',
          background: sprintOn ? 'rgba(0,255,0,0.25)' : 'rgba(255,255,255,0.08)',
          border: sprintOn ? '2px solid #0f0' : '1px solid rgba(255,255,255,0.15)',
          color: '#fff', fontSize: '0.55rem', fontWeight: 'bold',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 25, touchAction: 'none', cursor: 'pointer'
        }}>{sprintOn ? '⚡' : '🏃'}</div>
    </div>
  );
};

function drawBasket(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(x - 25, y - 25, 50, 50);
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 0.8;
  for (let i = -10; i <= 10; i += 4) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i * 0.4, y + 16); ctx.stroke(); }
}