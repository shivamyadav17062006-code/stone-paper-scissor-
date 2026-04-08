import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Gem, FileText, RotateCcw, Flame, History, Shield } from 'lucide-react';
import './App.css';

const MOVES = {
  ROCK: 'rock',
  PAPER: 'paper',
  SCISSORS: 'scissors'
};

const MOVE_ICONS = {
  [MOVES.ROCK]: <Gem size={28} />,
  [MOVES.PAPER]: <FileText size={28} />,
  [MOVES.SCISSORS]: <Hand size={28} />
};

const RESULTS = {
  WIN: 'win',
  LOSE: 'lose',
  TIE: 'tie'
};

function App() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (streak > bestStreak) {
      setBestStreak(streak);
    }
  }, [streak, bestStreak]);

  const getComputerChoice = () => {
    const choices = [MOVES.ROCK, MOVES.PAPER, MOVES.SCISSORS];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const determineWinner = (player, computer) => {
    if (player === computer) return RESULTS.TIE;
    
    if (
      (player === MOVES.ROCK && computer === MOVES.SCISSORS) ||
      (player === MOVES.PAPER && computer === MOVES.ROCK) ||
      (player === MOVES.SCISSORS && computer === MOVES.PAPER)
    ) {
      return RESULTS.WIN;
    }
    
    return RESULTS.LOSE;
  };

  const handlePlay = (choice) => {
    const compChoice = getComputerChoice();
    const roundResult = determineWinner(choice, compChoice);
    
    setPlayerChoice(choice);
    setComputerChoice(compChoice);
    setResult(roundResult);
    setRoundsPlayed(prev => prev + 1);
    
    // Update scores and streak
    if (roundResult === RESULTS.WIN) {
      setPlayerScore(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else if (roundResult === RESULTS.LOSE) {
      setComputerScore(prev => prev + 1);
      setStreak(0);
    }
    
    // Add to history
    setHistory(prev => [
      {
        id: Date.now(),
        round: roundsPlayed + 1,
        playerChoice: choice,
        computerChoice: compChoice,
        result: roundResult
      },
      ...prev
    ]);
  };

  const handleReset = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setRoundsPlayed(0);
    setStreak(0);
    setBestStreak(0);
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setHistory([]);
  };

  const getResultText = () => {
    if (!result) return "Select a move";
    if (result === RESULTS.WIN) return "You won";
    if (result === RESULTS.LOSE) return "Computer won";
    return "It's a tie";
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Computer VS You</h1>
        <p>Rock, Paper, Scissors.</p>
      </header>

      <div className="stats-container">
        <motion.div className="stat-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="stat-value">{roundsPlayed}</div>
          <div className="stat-label">Rounds</div>
        </motion.div>
        
        <motion.div className="stat-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="stat-value">{playerScore} - {computerScore}</div>
          <div className="stat-label">You : Comp</div>
        </motion.div>
        
        <motion.div className="stat-card streak-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="stat-value streak-value">
            <Flame size={24} fill={streak > 0 ? "currentColor" : "none"} />
            {streak}
          </div>
          <div className="stat-label">Streak (Best {bestStreak})</div>
        </motion.div>
      </div>

      <div className="main-content">
        <div className="game-area">
          
          <motion.div 
            key={result}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`result-banner ${!result ? 'result-start' : 'result-' + result}`}
          >
            {getResultText()}
          </motion.div>

          <div className="arena">
            <div className="player-side">
              <span className="stat-label">You</span>
              <motion.div 
                key={`p-${roundsPlayed}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`move-display ${result === RESULTS.WIN ? 'winner' : result === RESULTS.LOSE ? 'loser' : ''}`}
              >
                {playerChoice ? MOVE_ICONS[playerChoice] : <Shield size={32} strokeWidth={1.5} />}
              </motion.div>
            </div>
            
            <div className="vs-badge">VS</div>
            
            <div className="computer-side">
              <span className="stat-label">Computer</span>
              <motion.div 
                key={`c-${roundsPlayed}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`move-display ${result === RESULTS.LOSE ? 'winner' : result === RESULTS.WIN ? 'loser' : ''}`}
              >
                {computerChoice ? MOVE_ICONS[computerChoice] : <Shield size={32} strokeWidth={1.5} />}
              </motion.div>
            </div>
          </div>

          <div className="controls">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="choice-btn" onClick={() => handlePlay(MOVES.ROCK)}>
              <Gem size={28} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="choice-btn" onClick={() => handlePlay(MOVES.PAPER)}>
              <FileText size={28} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="choice-btn" onClick={() => handlePlay(MOVES.SCISSORS)}>
              <Hand size={28} />
            </motion.button>
          </div>

          <div className="action-buttons">
            <button className="btn btn-danger" onClick={handleReset}>
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>

        <div className="history-panel">
          <div className="history-header">
            <h2><History size={20} /> History</h2>
          </div>
          
          <div className="history-list">
            <AnimatePresence>
              {history.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="empty-history">
                  Play a round to start!
                </motion.div>
              ) : (
                history.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`history-item ${item.result}`}
                  >
                    <div className="history-round">#{item.round}</div>
                    <div className="history-moves">
                      {item.playerChoice === MOVES.ROCK && <Gem size={20} />}
                      {item.playerChoice === MOVES.PAPER && <FileText size={20} />}
                      {item.playerChoice === MOVES.SCISSORS && <Hand size={20} />}
                      
                      <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)' }}>vs</span>
                      
                      {item.computerChoice === MOVES.ROCK && <Gem size={20} />}
                      {item.computerChoice === MOVES.PAPER && <FileText size={20} />}
                      {item.computerChoice === MOVES.SCISSORS && <Hand size={20} />}
                    </div>
                    <div className="history-result">
                      {item.result === RESULTS.WIN ? 'W' : item.result === RESULTS.LOSE ? 'L' : '-'}
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
