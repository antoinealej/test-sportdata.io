import React, { useEffect, useState } from 'react';
import { Meteor } from 'meteor/meteor';
import GameData, { Game } from './GameData';
import Loader from './Loader';


const App: React.FC = () => {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchGames = () => {
    setError(''); // Clear previous errors
    setIsLoading(true);
    Meteor.call('getGamesByDate', date, (error: any, result: any) => {
      setIsLoading(false);
      if (error) {
        setError(error.reason);
        setGames([]);
      } else {
        setGames(result);
      }
    });
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#333' }}>NBA Games</h1>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ padding: '10px', marginRight: '10px' }}
      />
      <button onClick={fetchGames} style={{ padding: '10px' }}>Get Games</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {isLoading ? (
        <Loader message="Loading NBA games..." />
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {games.map(game => <GameData key={game.GameID} game={game} />)}
        </ul>
      )}
    </div>
  );
};

export default App;