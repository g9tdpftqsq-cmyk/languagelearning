import { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import GameBoard from './components/GameBoard';
import { storage } from './utils/storage';
import './App.css';

function App() {
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    // Check if player was previously selected
    const savedPlayer = storage.getPlayer();
    if (savedPlayer) {
      setPlayer(savedPlayer);
    }
  }, []);

  const handleSelectPlayer = (selectedPlayer) => {
    setPlayer(selectedPlayer);
  };

  const handleBackToHome = () => {
    storage.setPlayer(null);
    setPlayer(null);
  };

  return (
    <div className="app">
      {!player ? (
        <HomePage onSelectPlayer={handleSelectPlayer} />
      ) : (
        <GameBoard player={player} onBackToHome={handleBackToHome} />
      )}
    </div>
  );
}

export default App;
