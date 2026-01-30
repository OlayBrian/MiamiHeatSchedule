import { useState } from 'react'
import './App.css';
// This is the import that was "declared but never read"
import GameCard from './components/GameCard'; 

const App = () => {
  return (
    <div className="App">
      <h1>Miami Heat Schedule</h1>
      
      {/* YOU MUST ADD THIS PART BACK IN: */}
      <GameCard 
        opponent="Chicago Bulls"
        date="Sat, Jan 31"
        time="8:00 PM"
        location="Kaseya Center"
        ticketLink="https://www.ticketmaster.com" 
      />
      
    </div>
  )
}

export default App