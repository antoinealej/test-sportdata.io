import React from 'react';
import { createRoot } from 'react-dom/client';
import { Meteor } from 'meteor/meteor';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import App from './components/App';
import GameStats from './components/GameStats';

const Main: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/game/:gameId" element={<GameStats />} />
      </Routes>
    </Router>
  );
};

Meteor.startup(() => {
  const container = document.getElementById('react-target');
  const root = createRoot(container!);
  root.render(<Main />);
});
