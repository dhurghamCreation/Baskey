import React, { useState } from 'react';
import { useGame } from '../store/GameContext';
import { GENERIC_TEAMS, COURTS, AI_TEAM } from '../data/teams';

export const MainMenu: React.FC = () => {
  const { state, setScreen, addCoins, addGems } = useGame();
  const [activeTab, setActiveTab] = useState<'play' | 'team' | 'stats' | 'store' | 'train' | 'collection' | 'seasons' | 'objectives' | 'settings'>('play');

  const menuTabs = [
    { id: 'play', label: 'PLAY', icon: '' },
    { id: 'team', label: 'TEAM', icon: '' },
    { id: 'train', label: 'TRAIN', icon: '' },
    { id: 'store', label: 'STORE', icon: '' },
    { id: 'collection', label: 'COLLECT', icon: '' },
    { id: 'seasons', label: 'SEASONS', icon: '' },
    { id: 'objectives', label: 'GOALS', icon: '' },
    { id: 'settings', label: 'SETTINGS', icon: '' },
  ];

  return (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(180deg, #0a0a1a 0%, #1a1a3e 50%, #0a0a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      color: '#fff',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255,215,0,0.3)',
        background: 'rgba(0,0,0,0.5)'
      }}>
        <div>
          <span style={{ fontSize: '1.5rem' }}>🏀</span>
          <span style={{ marginLeft: '10px', fontSize: '1rem', fontWeight: 'bold', background: 'linear-gradient(90deg, #FFD700, #FFA500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ULTIMATE HOOPS
          </span>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span>🪙</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#FFD700' }}>{state.coins.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span>💎</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#00BFFF' }}>{state.gems}</span>
          </div>
        </div>
      </div>

      {/* Player Info Bar */}
      <div style={{
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{
          width: '50px', height: '50px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFD700, #FF6B00)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem'
        }}>
          {state.userPlayer.firstName[0]}{state.userPlayer.lastName[0]}
        </div>
        <div>
          <div style={{ fontWeight: 'bold' }}>{state.userPlayer.firstName} {state.userPlayer.lastName}</div>
          <div style={{ fontSize: '0.8rem', color: '#888' }}>
            LVL {state.userPlayer.level} · {state.userPlayer.position} · {state.userPlayer.ratings.overall} OVR
          </div>
          <div style={{ fontSize: '0.75rem', color: '#FFD700' }}>{state.stats.wins}W-{state.stats.losses}L</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '5px',
        padding: '10px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        {menuTabs.map(tab => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '8px 15px',
              borderRadius: '20px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              fontSize: '0.8rem',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #FFD700, #FFA500)' : 'rgba(255,255,255,0.05)',
              color: activeTab === tab.id ? '#000' : '#aaa',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              transition: '0.2s'
            }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '15px'
      }}>
        {activeTab === 'play' && <PlayPanel />}
        {activeTab === 'team' && <TeamPanel />}
        {activeTab === 'train' && <TrainingPanel />}
        {activeTab === 'store' && <StorePanel />}
        {activeTab === 'collection' && <CollectionPanel />}
        {activeTab === 'seasons' && <SeasonsPanel />}
        {activeTab === 'objectives' && <ObjectivesPanel />}
        {activeTab === 'settings' && <SettingsPanel />}
      </div>
    </div>
  );
};

const PlayPanel: React.FC = () => {
  const { setScreen, state } = useGame();
  const [selectedOpponent, setSelectedOpponent] = useState<string | null>(null);

  const teams = [AI_TEAM, ...GENERIC_TEAMS.slice(0, 4)];

  const startGame = () => {
    if (selectedOpponent) {
      setScreen('game');
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}>🏀 Select Opponent</h2>
      <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
        {teams.map(team => (
          <div
            key={team.id}
            onClick={() => setSelectedOpponent(team.id)}
            style={{
              padding: '15px',
              borderRadius: '12px',
              cursor: 'pointer',
              textAlign: 'center',
              border: selectedOpponent === team.id ? '2px solid #FFD700' : '2px solid rgba(255,255,255,0.1)',
              background: selectedOpponent === team.id ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.05)',
              transition: '0.2s'
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{team.logo}</div>
            <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{team.name}</div>
            <div style={{ fontSize: '0.8rem', color: '#888' }}>{team.city}</div>
            <div style={{
              fontSize: '0.75rem', marginTop: '5px',
              color: team.rating >= 90 ? '#FFD700' : team.rating >= 85 ? '#00FF00' : '#aaa'
            }}>
              {team.rating} OVR
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={startGame}
        disabled={!selectedOpponent}
        style={{
          width: '100%',
          padding: '15px',
          marginTop: '20px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          borderRadius: '12px',
          border: 'none',
          background: selectedOpponent ? 'linear-gradient(135deg, #FFD700, #FF6B00)' : '#333',
          color: selectedOpponent ? '#000' : '#666',
          cursor: selectedOpponent ? 'pointer' : 'not-allowed',
          transition: '0.2s'
        }}
      >
        START GAME
      </button>
    </div>
  );
};

const TeamPanel: React.FC = () => {
  const { state } = useGame();
  const [selectedTeam, setSelectedTeam] = useState(GENERIC_TEAMS[0]);

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}>👥 Team Selection</h2>
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', marginBottom: '20px' }}>
        {GENERIC_TEAMS.map(team => (
          <div
            key={team.id}
            onClick={() => setSelectedTeam(team)}
            style={{
              padding: '10px 15px',
              borderRadius: '10px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              background: selectedTeam.id === team.id ? team.primaryColor : 'rgba(255,255,255,0.05)',
              border: selectedTeam.id === team.id ? '2px solid gold' : '2px solid transparent',
              color: '#fff',
              fontWeight: selectedTeam.id === team.id ? 'bold' : 'normal'
            }}
          >
            {team.logo} {team.abbreviation}
          </div>
        ))}
      </div>
      <div style={{
        padding: '15px',
        borderRadius: '12px',
        background: 'rgba(255,255,255,0.05)'
      }}>
        <h3 style={{ color: selectedTeam.primaryColor }}>{selectedTeam.logo} {selectedTeam.name}</h3>
        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '15px' }}>
          {selectedTeam.city} · {selectedTeam.wins}W-{selectedTeam.losses}L · {selectedTeam.rating} OVR
        </div>
        {selectedTeam.players.map(p => (
          <div key={p.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{
                display: 'inline-block',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: p.skinTone,
                border: '2px solid #555'
              }} />
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{p.firstName} {p.lastName}</div>
                <div style={{ fontSize: '0.75rem', color: '#888' }}>#{p.number} · {p.position}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: '1.1rem',
                fontWeight: 'bold',
                color: p.ratings.overall >= 90 ? '#FFD700' : p.ratings.overall >= 80 ? '#00FF00' : '#aaa'
              }}>
                {p.ratings.overall}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#666' }}>OVR</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TrainingPanel: React.FC = () => {
  const { state, trainDrill } = useGame();
  const [trainingInProgress, setTrainingInProgress] = useState<string | null>(null);
  const [trainingProgress, setTrainingProgress] = useState(0);

  const startTraining = (drillId: string, duration: number) => {
    setTrainingInProgress(drillId);
    setTrainingProgress(0);
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          trainDrill(drillId);
          setTimeout(() => setTrainingInProgress(null), 500);
          return 100;
        }
        return prev + (100 / (duration / 0.1));
      });
    }, 100);
  };

  const player = state.userPlayer;

  const statLabels: Record<string, string> = {
    speed: 'Speed', shooting: 'Shooting', defense: 'Defense',
    dribbling: 'Dribbling', stamina: 'Stamina', strength: 'Strength',
    vertical: 'Vertical', overall: 'Overall', potential: 'Potential'
  };

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}> Training Ground</h2>

      {/* Player Stats Display */}
      <div style={{
        padding: '15px',
        borderRadius: '12px',
        background: 'rgba(255,255,255,0.05)',
        marginBottom: '15px'
      }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>{player.firstName} {player.lastName}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {Object.entries(statLabels).map(([key, label]) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#aaa' }}>{label}</span>
              <span style={{
                fontWeight: 'bold',
                color: (player.ratings as any)[key] >= 85 ? '#FFD700' : (player.ratings as any)[key] >= 70 ? '#00FF00' : '#aaa'
              }}>
                {(player.ratings as any)[key]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Drills */}
      {state.trainingDrills.map(drill => (
        <div key={drill.id} style={{
          padding: '12px',
          borderRadius: '10px',
          background: trainingInProgress === drill.id ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.03)',
          marginBottom: '8px',
          border: trainingInProgress === drill.id ? '1px solid #FFD700' : '1px solid rgba(255,255,255,0.05)',
          opacity: drill.unlocked ? 1 : 0.5
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{drill.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#888' }}>{drill.description}</div>
              <div style={{ fontSize: '0.7rem', color: '#666', marginTop: '4px' }}>
                +{drill.xpReward} XP · {statLabels[drill.statBoosted]} +1
                <span style={{
                  marginLeft: '8px',
                  color: drill.difficulty === 'easy' ? '#00FF00' : drill.difficulty === 'medium' ? '#FFD700' : '#FF4444'
                }}>
                  {drill.difficulty.toUpperCase()}
                </span>
              </div>
            </div>
            <button
              onClick={() => startTraining(drill.id, drill.duration)}
              disabled={trainingInProgress !== null || !drill.unlocked}
              style={{
                padding: '8px 15px',
                borderRadius: '8px',
                border: 'none',
                background: trainingInProgress === drill.id ? '#FFD700' : drill.unlocked ? '#444' : '#222',
                color: trainingInProgress === drill.id ? '#000' : drill.unlocked ? '#fff' : '#444',
                cursor: trainingInProgress !== null || !drill.unlocked ? 'not-allowed' : 'pointer',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}
            >
              {trainingInProgress === drill.id ? `${Math.round(trainingProgress)}%` : drill.unlocked ? 'GO' : '🔒'}
            </button>
          </div>
          {trainingInProgress === drill.id && (
            <div style={{
              width: '100%',
              height: '4px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '2px',
              marginTop: '10px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${trainingProgress}%`,
                background: 'linear-gradient(90deg, #FFD700, #FF6B00)',
                borderRadius: '2px',
                transition: 'width 0.2s'
              }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const StorePanel: React.FC = () => {
  const { state, buyItem } = useGame();

  const canBuy = (item: any) => {
    if (item.unlocked) return false;
    const currency = item.currency === 'coins' ? state.coins : state.gems;
    return currency >= item.price;
  };

  const handleBuy = (item: any) => {
    if (canBuy(item)) {
      buyItem(item.id);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}> Store</h2>
      <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
        {state.shopItems.map(item => (
          <div key={item.id} style={{
            padding: '12px',
            borderRadius: '10px',
            background: item.unlocked ? 'rgba(0,255,0,0.05)' : 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.05)',
            opacity: item.unlocked ? 0.6 : 1
          }}>
            <div style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '8px' }}>{item.image}</div>
            <div style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{item.name}</div>
            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '8px' }}>{item.description}</div>
            {item.unlocked ? (
              <div style={{ textAlign: 'center', color: '#00FF00', fontSize: '0.8rem' }}>✓ OWNED</div>
            ) : (
              <button
                onClick={() => handleBuy(item)}
                disabled={!canBuy(item)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  border: 'none',
                  background: canBuy(item) ? 'linear-gradient(135deg, #FFD700, #FFA500)' : '#333',
                  color: canBuy(item) ? '#000' : '#666',
                  cursor: canBuy(item) ? 'pointer' : 'not-allowed',
                  fontWeight: 'bold',
                  fontSize: '0.8rem'
                }}
              >
                {item.currency === 'coins' ? '🪙' : '💎'} {item.price.toLocaleString()}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const CollectionPanel: React.FC = () => {
  const { state } = useGame();

  const rarityColors: Record<string, string> = {
    common: '#aaa', rare: '#4169E1', epic: '#9B30FF', legendary: '#FFD700'
  };

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}>🏆 Collection</h2>
      <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        {state.collectionItems.map(item => (
          <div key={item.id} style={{
            padding: '15px',
            borderRadius: '10px',
            textAlign: 'center',
            background: item.obtained ? `rgba(255,215,0,0.05)` : 'rgba(255,255,255,0.02)',
            border: `2px solid ${item.obtained ? rarityColors[item.rarity] : 'rgba(255,255,255,0.05)'}`,
            opacity: item.obtained ? 1 : 0.4,
            filter: item.obtained ? 'none' : 'grayscale(100%)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '5px' }}>{item.image}</div>
            <div style={{ fontWeight: 'bold', fontSize: '0.8rem' }}>{item.name}</div>
            <div style={{
              fontSize: '0.65rem',
              color: rarityColors[item.rarity],
              fontWeight: 'bold',
              marginTop: '4px'
            }}>
              {item.rarity.toUpperCase()}
            </div>
            <div style={{ fontSize: '0.65rem', color: '#888', marginTop: '2px' }}>{item.description}</div>
            {item.obtained && <div style={{ color: '#00FF00', fontSize: '0.7rem', marginTop: '5px' }}>✓ OBTAINED</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

const SeasonsPanel: React.FC = () => {
  const { state } = useGame();

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}>📅 Seasons</h2>
      {state.seasons.map(season => (
        <div key={season.id} style={{
          padding: '15px',
          borderRadius: '12px',
          background: 'rgba(255,255,255,0.05)',
          marginBottom: '15px',
          border: '1px solid rgba(255,215,0,0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{season.name}</span>
              <span style={{
                marginLeft: '10px',
                padding: '2px 8px',
                borderRadius: '4px',
                background: season.tier === 'Bronze' ? '#CD7F32' : '#C0C0C0',
                fontSize: '0.7rem'
              }}>
                {season.tier}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#888' }}>XP: {state.seasonXp}</div>
          </div>

          <div style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '3px',
            overflow: 'hidden',
            marginBottom: '15px'
          }}>
            <div style={{
              height: '100%',
              width: `${Math.min(100, (state.seasonXp / (season.rewards[season.rewards.length - 1]?.xpRequired || 12500)) * 100)}%`,
              background: 'linear-gradient(90deg, #FFD700, #FF6B00)',
              borderRadius: '3px',
              transition: 'width 0.3s'
            }} />
          </div>

          {season.rewards.map(reward => {
            const unlocked = state.seasonXp >= reward.xpRequired;
            return (
              <div key={reward.level} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px',
                borderRadius: '8px',
                marginBottom: '5px',
                background: unlocked ? (reward.claimed ? 'rgba(0,255,0,0.05)' : 'rgba(255,215,0,0.05)') : 'rgba(255,255,255,0.02)',
                opacity: unlocked ? 1 : 0.5
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '25px',
                    height: '25px',
                    borderRadius: '50%',
                    background: unlocked ? '#FFD700' : '#444',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    color: unlocked ? '#000' : '#888'
                  }}>
                    {reward.level}
                  </span>
                  <div>
                    <div style={{ fontSize: '0.85rem' }}>{reward.rewardName}</div>
                    <div style={{ fontSize: '0.65rem', color: '#888' }}>{reward.xpRequired.toLocaleString()} XP</div>
                  </div>
                </div>
                <button
                  disabled={!unlocked || reward.claimed}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: reward.claimed ? '#333' : unlocked ? '#FFD700' : '#222',
                    color: reward.claimed ? '#666' : unlocked ? '#000' : '#444',
                    cursor: unlocked && !reward.claimed ? 'pointer' : 'not-allowed',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}
                >
                  {reward.claimed ? '✓' : unlocked ? 'CLAIM' : '🔒'}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const ObjectivesPanel: React.FC = () => {
  const { state } = useGame();

  return (
    <div>
      <h2 style={{ marginBottom: '15px' }}>🎯 Objectives</h2>
      {(['daily', 'weekly', 'season'] as const).map(type => {
        const objs = state.objectives.filter(o => o.type === type);
        if (objs.length === 0) return null;
        return (
          <div key={type} style={{ marginBottom: '20px' }}>
            <h3 style={{
              fontSize: '1rem',
              color: type === 'daily' ? '#FFD700' : type === 'weekly' ? '#00BFFF' : '#FF6B00',
              marginBottom: '10px',
              textTransform: 'capitalize'
            }}>
              {type}
            </h3>
            {objs.map(obj => {
              const progress = Math.min(100, (obj.progress / obj.requirement) * 100);
              return (
                <div key={obj.id} style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: obj.completed ? 'rgba(0,255,0,0.05)' : 'rgba(255,255,255,0.03)',
                  marginBottom: '8px',
                  border: '1px solid rgba(255,255,255,0.05)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{obj.title}</div>
                      <div style={{ fontSize: '0.75rem', color: '#888' }}>{obj.description}</div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#FFD700' }}>
                      {obj.reward.type === 'coins' && '🪙'}
                      {obj.reward.type === 'gems' && '💎'}
                      {obj.reward.type === 'xp' && '⚡'}
                      {obj.reward.amount}
                    </div>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '4px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${progress}%`,
                      background: obj.completed ? '#00FF00' : 'linear-gradient(90deg, #FFD700, #FF6B00)',
                      borderRadius: '2px',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '5px',
                    fontSize: '0.7rem',
                    color: '#666'
                  }}>
                    <span>{obj.progress}/{obj.requirement}</span>
                    {obj.completed && !obj.claimed && <span style={{ color: '#FFD700' }}>Ready to claim!</span>}
                    {obj.claimed && <span style={{ color: '#00FF00' }}>✓ Claimed</span>}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

const SettingsPanel: React.FC = () => {
  const { state } = useGame();

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>⚙️ Settings</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <SettingSlider label="Music Volume" value={state.settings.musicVolume} />
        <SettingSlider label="SFX Volume" value={state.settings.sfxVolume} />
        <SettingSelect
          label="Difficulty"
          value={state.settings.difficulty}
          options={[
            { value: 'rookie', label: 'Rookie' },
            { value: 'pro', label: 'Pro' },
            { value: 'allStar', label: 'All-Star' },
            { value: 'hallOfFame', label: 'Hall of Fame' }
          ]}
        />
        <SettingToggle label="Show Shot Meter" value={state.settings.showShotMeter} />
        <SettingToggle label="Controller Vibration" value={state.settings.controllerVibration} />
        <SettingToggle label="Auto Substitution" value={state.settings.autoSubstitution} />
        <div style={{
          padding: '15px',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.03)',
          marginTop: '20px'
        }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Statistics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.85rem' }}>
            <StatRow label="Games Played" value={state.stats.gamesPlayed} />
            <StatRow label="Total Points" value={state.stats.points} />
            <StatRow label="Best Score" value={state.stats.bestScore} />
            <StatRow label="Win Streak" value={state.stats.winStreak} />
            <StatRow label="Steals" value={state.stats.steals} />
            <StatRow label="Blocks" value={state.stats.blocks} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper components
const SettingSlider: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <input
        type="range"
        defaultValue={value}
        style={{ accentColor: '#FFD700' }}
      />
      <span style={{ fontSize: '0.8rem', color: '#aaa', width: '35px', textAlign: 'right' }}>{value}%</span>
    </div>
  </div>
);

const SettingToggle: React.FC<{ label: string; value: boolean }> = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    <div style={{
      width: '50px',
      height: '26px',
      borderRadius: '13px',
      background: value ? '#FFD700' : '#444',
      position: 'relative',
      cursor: 'pointer',
      transition: '0.2s'
    }}>
      <div style={{
        width: '22px',
        height: '22px',
        borderRadius: '50%',
        background: '#fff',
        position: 'absolute',
        top: '2px',
        left: value ? '26px' : '2px',
        transition: '0.2s'
      }} />
    </div>
  </div>
);

const SettingSelect: React.FC<{
  label: string;
  value: string;
  options: { value: string; label: string }[];
}> = ({ label, value, options }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    <select
      defaultValue={value}
      style={{
        padding: '6px 12px',
        borderRadius: '8px',
        border: '1px solid #444',
        background: '#222',
        color: '#fff',
        fontSize: '0.85rem',
        cursor: 'pointer'
      }}
    >
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </div>
);

const StatRow: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
    <span style={{ color: '#888' }}>{label}</span>
    <span style={{ fontWeight: 'bold' }}>{value}</span>
  </div>
);