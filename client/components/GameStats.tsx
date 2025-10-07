// client/components/GameStats.tsx

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import Loader from './Loader';

interface Player {
  PlayerID: number;
  FirstName: string;
  LastName: string;
  Position: string;
  Jersey: number;
}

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
  AwayPlayers?: Player[]; // Add players data
  HomePlayers?: Player[]; // Add players data
}

const sortPlayers = (players?: Player[]) => {
  if (!players) return [];
  return players.sort((a, b) => {
    const firstNameComparison = a.FirstName.localeCompare(b.FirstName);
    return firstNameComparison !== 0 ? firstNameComparison : a.LastName.localeCompare(b.LastName);
  });
}

const GameStats: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const [gameStats, setGameStats] = useState<GameStats | null>(null);
  const [loadingString, setLoadingString] = useState<string>('Loading...');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchGameStats = async () => {
      try {
        setLoadingString('Loading game stats...');
        const response = await axios.get(`https://api.sportsdata.io/v3/nba/stats/json/BoxScoreFinal/${gameId}?key=66657caa22884ac7a1ad3b477a401d7b`);
        setLoadingString('Loading away player stats...');
        const responseAway = await axios.get(`https://api.sportsdata.io/v3/nba/scores/json/PlayersBasic/${response.data.Game.AwayTeam}?key=66657caa22884ac7a1ad3b477a401d7b`);
        setLoadingString('Loading home player stats...');
        const responseHome = await axios.get(`https://api.sportsdata.io/v3/nba/scores/json/PlayersBasic/${response.data.Game.HomeTeam}?key=66657caa22884ac7a1ad3b477a401d7b`);

        response.data.AwayPlayers = responseAway.data;
        response.data.HomePlayers = responseHome.data;

        setGameStats(response.data);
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
        <Loader message={loadingString} />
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
        {gameStats.Game.Status === 'Final' ? (
          <div style={{ fontSize: '1.5em' }}>
            {gameStats.Game.AwayTeamScore} : {gameStats.Game.HomeTeamScore}
          </div>
        ) : null}
      </div>
      <p style={{ margin: '10px 0' }}>Date: {new Date(gameStats.Game.DateTime).toLocaleString()}</p>
      <p style={{ margin: '10px 0' }}>Status: {gameStats.Game.Status}</p>
      {gameStats.Game.Status === 'Final' ? (
        <>
          <h3>Quarters:</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {gameStats.Quarters.map((quarter) => (
              <li key={quarter.QuarterID} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
                <span>Quarter {quarter.Number}:</span>
                <span>{quarter.AwayScore} - {quarter.HomeScore}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <h4>{gameStats.Game.AwayTeam} Players:</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Name</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Jersey</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Position</th>
              </tr>
            </thead>
            <tbody>
              {sortPlayers(gameStats.AwayPlayers)?.map(player => (
                <tr key={player.PlayerID}>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    {player.FirstName} {player.LastName}
                  </td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>#{player.Jersey}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{player.Position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ flex: 1 }}>
          <h4>{gameStats.Game.HomeTeam} Players:</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Name</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Jersey</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Position</th>
              </tr>
            </thead>
            <tbody>
              {sortPlayers(gameStats.HomePlayers)?.map(player => (
                <tr key={player.PlayerID}>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    {player.FirstName} {player.LastName}
                  </td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>#{player.Jersey}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{player.Position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GameStats;