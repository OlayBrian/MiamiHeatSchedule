// src/App.jsx
import { useState } from 'react'
import './App.css';
import GameCard from './components/GameCard'; 
import games from './gameData'; 

const App = () => {
  console.log("My Data:", games);
  return (
    <div className="App">
      <h1 className = 'Heading'>Miami Heat Schedule</h1>
      
      <div className="card-container">
        {games.map((game) => (
          <GameCard 
            key={game.id}
            opponent={game.opponent}
            date={game.date}
            time={game.time}
            location={game.location}
            infolink={game.infolink} 
            image={game.image}
          />
        ))}
      </div>
      
    </div>
  )
}

export default App;