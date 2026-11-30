import {useState, useEffect} from 'react';
import GamesHub from './GamesHub';
import GameDetails from './GameDetails';
import { Routes, Route } from 'react-router-dom';

function App() {
 
  return (
    
    <div className="App">
      
      <h1>Games Hub</h1>
      <Routes>
        <Route path="/" element={<GamesHub />} />
        <Route path="/game/:id" element={<GameDetails />} />
      </Routes>
      
    </div>
  );
}
export default  App;