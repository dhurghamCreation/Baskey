import React, { useEffect, useState } from 'react';
import { useGame } from '../store/GameContext';

export const LoadingScreen: React.FC = () => {
  const { setScreen } = useGame();
  const [progress, setProgress] = useState(0);
  const [tip, setTip] = useState('');

  const tips = [
    'Dribble with the left joystick and shoot with the shoot button!',
    'Time your jump to block opponent shots!',
    'Use the steal button to grab the ball from opponents!',
    'Complete objectives to earn coins and gems!',
    'Train your player to improve their ratings!',
    'Unlock new courts in the shop!',
    'Win streaks give bonus rewards!',
    'Higher difficulty means more XP and coins!'
  ];

  useEffect(() => {
    setTip(tips[Math.floor(Math.random() * tips.length)]);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setScreen('mainMenu'), 300);
          return 100;
        }
        return prev + (Math.random() * 15 + 5);
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #0a0a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      overflow: 'hidden'
    }}>
      {/* Animated basketball icon */}
      <div style={{
        fontSize: '80px',
        animation: 'bounce 0.8s ease infinite alternate'
      }}>
        🏀
      </div>

      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        background: 'linear-gradient(90deg, #FFD700, #FFA500, #FFD700)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: 'none',
        marginTop: '20px'
      }}>
        ULTIMATE HOOPS 2026
      </h1>

      <div style={{
        width: '80%',
        maxWidth: '500px',
        height: '8px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '4px',
        marginTop: '40px',
        overflow: 'hidden',
        border: '1px solid rgba(255,215,0,0.3)'
      }}>
        <div style={{
          height: '100%',
          width: `${Math.min(100, progress)}%`,
          background: 'linear-gradient(90deg, #FFD700, #FF6B00)',
          borderRadius: '4px',
          transition: 'width 0.3s ease'
        }} />
      </div>

      <p style={{
        marginTop: '20px',
        fontSize: '0.9rem',
        color: '#aaa',
        fontStyle: 'italic'
      }}>
        {tip}
      </p>

      <p style={{
        marginTop: '10px',
        fontSize: '0.8rem',
        color: '#666'
      }}>
        Loading... {Math.round(Math.min(100, progress))}%
      </p>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0px) rotate(-10deg); }
          to { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};