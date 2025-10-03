import React from 'react';

import './GameData.css';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

export interface Game {
  GameID: number;
  AwayTeam: string;
  HomeTeam: string;
  AwayTeamScore: number | null;
  HomeTeamScore: number | null;
  DateTime: string;
  Status: string;
  PointSpread: number;
  OverUnder: number;
}

interface GameDataProps {
  game: Game;
}

const GameData: React.FC<GameDataProps> = ({ game }) => {
  return (
    <li key={game.GameID} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #ccc' }}>
      <div>
        <h3 style={{ margin: '0' }}>{game.AwayTeam} vs {game.HomeTeam}</h3>
        <p style={{ margin: '5px 0' }}>Date: {new Date(game.DateTime).toLocaleString()}</p>
        <p style={{ margin: '5px 0' }}>Status: {game.Status}</p>
      </div>
      {game.Status === 'Final' ? (
        <Link to={`/game/${game.GameID}`} style={{ textDecoration: 'none', color: '#007bff' }}>
          <FontAwesomeIcon icon={faArrowRight} />
        </Link>) : null}
    </li>
  );
};

export default GameData;