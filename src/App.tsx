import React from 'react';
import { GameProvider, useGame } from './store/GameContext';
import { LoadingScreen } from './components/LoadingScreen';
import { MainMenu } from './components/MainMenu';
import { GameScreen } from './components/GameScreen';
import { WinScreen } from './components/WinScreen';

const AppContent: React.FC = () => {
  const { state } = useGame();

  switch (state.screen) {
    case 'loading':
      return <LoadingScreen />;
    case 'mainMenu':
      return <MainMenu />;
    case 'game':
      return <GameScreen />;
    case 'win':
      return <WinScreen />;
    default:
      return <LoadingScreen />;
  }
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;