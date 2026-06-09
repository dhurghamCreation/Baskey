import React, { useState } from "react";

type GameMode = 'friendly' | 'league' | 'trophies' | 'settings';

export const WelcomeScreen: React.FC<{ onStart: (mode: GameMode) => void }> = ({ onStart }) => {
  const [activeTab, setActiveTab] = useState<GameMode>('friendly');

  const modes = [
    { id: 'friendly', label: 'Friendly', icon: '🏀', desc: 'Quick 1v1 or 3v3 practice' },
    { id: 'league', label: 'Pro League', icon: '🏆', desc: 'Season play for the championship' },
    { id: 'trophies', label: 'Trophy Room', icon: '🥇', desc: 'Your career achievements' },
  ];

  return (
    <div className="menu-container" style={{
      height: "100vh", background: "radial-gradient(circle, #1a1a2e, #16213e, #0f3460)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white"
    }}>
      <h1 style={{ fontSize: "5rem", color: "#FFD700", textShadow: "0 0 30px #FFD700", marginBottom: "40px" }}>ULTIMATE HOOPS 2026</h1>
      
      <div style={{ display: "flex", gap: "20px", background: "rgba(255,255,255,0.1)", padding: "30px", borderRadius: "20px", backdropFilter: "blur(10px)" }}>
        {modes.map(m => (
          <div 
            key={m.id} 
            onClick={() => setActiveTab(m.id as GameMode)}
            style={{
              width: "200px", padding: "20px", borderRadius: "15px", cursor: "pointer",
              background: activeTab === m.id ? "#FFD700" : "rgba(0,0,0,0.3)",
              color: activeTab === m.id ? "black" : "white", transition: "0.3s"
            }}
          >
            <div style={{ fontSize: "3rem" }}>{m.icon}</div>
            <h3>{m.label}</h3>
            <p style={{ fontSize: "0.8rem" }}>{m.desc}</p>
          </div>
        ))}
      </div>

      <button 
        onClick={() => onStart(activeTab)}
        style={{ marginTop: "40px", padding: "15px 60px", fontSize: "1.5rem", borderRadius: "50px", border: "none", background: "#FFD700", fontWeight: "bold", cursor: "pointer" }}
      >
        START SESSION
      </button>
    </div>
  );
};