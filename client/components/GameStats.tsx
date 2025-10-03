// client/components/GameStats.tsx

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

interface Quarter {
  QuarterID: number;
  GameID: number;
  Number: number;
  Name: string;
  AwayScore: number;
  HomeScore: number;
}

interface GameStats {
  Game: {
    GameID: number;
    AwayTeam: string;
    HomeTeam: string;
    AwayTeamScore: number | null;
    HomeTeamScore: number | null;
    Status: string;
    DateTime: string;
  };
  Quarters: Quarter[];
}

const GameStats: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const [gameStats, setGameStats] = useState<GameStats | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchGameStats = async () => {
      try {
        const response = await axios.get(`https://api.sportsdata.io/v3/nba/stats/json/BoxScoreFinal/${gameId}?key=66657caa22884ac7a1ad3b477a401d7b`);
        setGameStats(response.data); // Access the first element of the array
      } catch (err) {
        setError('Failed to fetch game stats.');
      }
    };

    fetchGameStats();
  }, [gameId]);

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  if (!gameStats) {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
          <FontAwesomeIcon icon={faArrowLeft} /> Back to Games
        </Link>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
        <FontAwesomeIcon icon={faArrowLeft} /> Back to Games
      </Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>{gameStats.Game.AwayTeam} vs {gameStats.Game.HomeTeam}</h2>
        <div style={{ fontSize: '1.5em' }}>
          {gameStats.Game.AwayTeamScore} : {gameStats.Game.HomeTeamScore}
        </div>
      </div>
      <p style={{ margin: '10px 0' }}>Date: {new Date(gameStats.Game.DateTime).toLocaleString()}</p>
      <p style={{ margin: '10px 0' }}>Status: {gameStats.Game.Status}</p>
      <h3>Quarters:</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {gameStats.Quarters.map((quarter) => (
          <li key={quarter.QuarterID} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
            <span>Quarter {quarter.Number}:</span>
            <span>{quarter.AwayScore} - {quarter.HomeScore}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GameStats;