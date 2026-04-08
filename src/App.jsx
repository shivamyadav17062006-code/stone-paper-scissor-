import { useState } from 'react';
import './App.css';

function App() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');

  const getComputerChoice = () => {
    const choices = ['stone', 'paper', 'scissor'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const handlePlay = (choice) => {
    const compChoice = getComputerChoice();
    setPlayerChoice(choice);
    setComputerChoice(compChoice);
    setRoundsPlayed(r => r + 1);
    
    let currentResult = '';
    
    if (choice === compChoice) {
      currentResult = "It's a tie";
      setResult(currentResult);
      setStreak(0);
    } else if (
      (choice === 'stone' && compChoice === 'scissor') ||
      (choice === 'paper' && compChoice === 'stone') ||
      (choice === 'scissor' && compChoice === 'paper')
    ) {
      currentResult = "You won";
      setResult(currentResult);
      setPlayerScore(p => p + 1);
      setStreak(s => s + 1);
    } else {
      currentResult = "Computer won";
      setResult(currentResult);
      setComputerScore(c => c + 1);
      setStreak(0);
    }

    setHistory(prev => [
      {
        round: roundsPlayed + 1,
        player: choice,
        computer: compChoice,
        result: currentResult
      },
      ...prev
    ]);
  };

  const handleReset = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setRoundsPlayed(0);
    setStreak(0);
    setHistory([]);
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('');
  };

  const getIcon = (move) => {
    if (move === 'stone') return '🪨';
    if (move === 'paper') return '📄';
    if (move === 'scissor') return '✂️';
    return '';
  };

  return (
    <div className="basic-app">
      <h1>Stone Paper Scissor</h1>
      
      <div className="stats-board">
        <p>Rounds Played: {roundsPlayed}</p>
        <p>Current Win Streak: {streak}</p>
        <p>Score: You {playerScore} - {computerScore} Computer</p>
      </div>

      <div className="game-buttons" style={{ margin: '20px 0' }}>
        <button onClick={() => handlePlay('stone')}>
          🪨 <br/> Stone
        </button>
        <button onClick={() => handlePlay('paper')}>
          📄 <br/> Paper
        </button>
        <button onClick={() => handlePlay('scissor')}>
          ✂️ <br/> Scissor
        </button>
      </div>

      <div className="results-area" style={{ margin: '20px 0', minHeight: '100px' }}>
        {playerChoice && (
          <>
            <p>You chose: {getIcon(playerChoice)} | Computer chose: {getIcon(computerChoice)}</p>
            <h3>Result: {result}</h3>
          </>
        )}
      </div>

      <button className="reset-btn" onClick={handleReset}>
        Reset Game
      </button>

      {history.length > 0 && (
        <div className="history-section" style={{ marginTop: '40px' }}>
          <h3>Move History</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {history.map((h, i) => (
              <li key={i} style={{ borderBottom: '1px solid #ddd', padding: '10px 0' }}>
                <strong>Round {h.round}:</strong> You {getIcon(h.player)} vs Computer {getIcon(h.computer)} - <em>{h.result}</em>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;


