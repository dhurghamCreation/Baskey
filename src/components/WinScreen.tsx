import React, { useEffect } from 'react';
import { useGame } from '../store/GameContext';
import confetti from 'canvas-confetti';

export const WinScreen: React.FC = () => {
  const { state, setScreen, addCoins, addGems } = useGame();
  const lastGame = state.gameHistory[state.gameHistory.length - 1];
  const won = lastGame?.won ?? true;
  const gotXp = won ? 500 : 100;
  const gotCoins = won ? 200 : 50;
  const gotGems = won ? 10 : 2;

  useEffect(() => {
    if (won) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FF6B00', '#FF0000', '#00FF00', '#0000FF']
      });
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.5, x: 0.3 }
        });
      }, 500);
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.5, x: 0.7 }
        });
      }, 1000);
    }
  }, [won]);

  return (
    <div style={{
      height: '100vh',
      background: won
        ? 'linear-gradient(135deg, #1a1a2e 0%, #2a1a3e 30%, #1a2a1e 70%, #0a0a1a 100%)'
        : 'linear-gradient(135deg, #1a1a1a 0%, #2a1a1a 50%, #1a1a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      overflow: 'hidden',
      padding: '20px'
    }}>
      {/* Trophy/Icons */}
      <div style={{
        fontSize: won ? '6rem' : '4rem',
        animation: 'trophyBounce 1s ease infinite alternate',
        marginBottom: '10px'
      }}>
        {won ? '🏆' : '💪'}
      </div>

      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        background: won
          ? 'linear-gradient(90deg, #FFD700, #FFA500, #FFD700)'
          : 'linear-gradient(90deg, #aaa, #888)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '5px'
      }}>
        {won ? 'VICTORY!' : 'GOOD EFFORT!'}
      </h1>

      <p style={{
        color: '#888',
        fontSize: '1rem',
        marginBottom: '20px'
      }}>
        {won ? `You defeated ${lastGame?.opponent || 'the opponent'}!` : `Keep practicing!`}
      </p>

      {/* Score Summary */}
      <div style={{
        display: 'flex',
        gap: '40px',
        padding: '20px 40px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '20px',
        border: '1px solid rgba(255,215,0,0.2)',
        marginBottom: '25px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#888' }}>YOUR SCORE</div>
          <div style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: won ? '#FFD700' : '#ff4444'
          }}>
            {lastGame?.score || 0}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: '2rem', color: '#666' }}>
          vs
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#888' }}>OPPONENT</div>
          <div style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: lastGame?.score ? '#ff4444' : '#888'
          }}>
            {lastGame?.score ? Math.floor(lastGame.score * 0.7 + Math.random() * 10) : 0}
          </div>
        </div>
      </div>

      {/* Rewards */}
      <div style={{
        background: 'rgba(255,215,0,0.05)',
        border: '1px solid rgba(255,215,0,0.2)',
        borderRadius: '15px',
        padding: '20px',
        width: '300px',
        marginBottom: '30px'
      }}>
        <h3 style={{ textAlign: 'center', marginBottom: '15px', fontSize: '1rem', color: '#FFD700' }}>REWARDS</h3>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <RewardItem icon="⚡" label="XP" value={gotXp} />
          <RewardItem icon="🪙" label="Coins" value={gotCoins} />
          <RewardItem icon="💎" label="Gems" value={gotGems} />
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '280px' }}>
        <button
          onClick={() => setScreen('mainMenu')}
          style={{
            padding: '15px',
            borderRadius: '12px',
            border: 'none',
            background: 'linear-gradient(135deg, #FFD700, #FF6B00)',
            color: '#000',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          🏠 BACK TO MENU
        </button>
        <button
          onClick={() => setScreen('game')}
          style={{
            padding: '15px',
            borderRadius: '12px',
            border: '2px solid rgba(255,255,255,0.2)',
            background: 'transparent',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          🔄 PLAY AGAIN
        </button>
        <button
          onClick={() => setScreen('training')}
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'transparent',
            color: '#888',
            fontSize: '0.9rem',
            cursor: 'pointer'
          }}
        >
          🏋️ TRAIN YOUR PLAYER
        </button>
      </div>

      <style>{`
        @keyframes trophyBounce {
          from { transform: translateY(0) scale(1); }
          to { transform: translateY(-15px) scale(1.05); }
        }
      `}</style>
    </div>
  );
};

const RewardItem: React.FC<{ icon: string; label: string; value: number }> = ({ icon, label, value }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{icon}</div>
    <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#FFD700' }}>+{value}</div>
    <div style={{ fontSize: '0.7rem', color: '#888' }}>{label}</div>
  </div>
);