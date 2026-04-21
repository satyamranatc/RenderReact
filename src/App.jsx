import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const increment = () => {
    setIsAnimating(true);
    setCount((prev) => prev + 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const decrement = () => {
    setIsAnimating(true);
    setCount((prev) => prev - 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <main className="container">
      <div className="glow-orb primary"></div>
      <div className="glow-orb secondary"></div>
      
      <section className="counter-card">
        <header>
          <h1>Quantum Counter</h1>
          <p>Precision increment engine</p>
        </header>

        <div className={`display ${isAnimating ? 'pulse' : ''}`}>
          <span className="count-number">{count}</span>
        </div>

        <div className="controls">
          <button 
            className="btn btn-secondary" 
            onClick={decrement}
            aria-label="Decrease count"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <button 
            className="btn btn-reset" 
            onClick={reset}
            aria-label="Reset count"
          >
            Reset
          </button>

          <button 
            className="btn btn-primary" 
            onClick={increment}
            aria-label="Increase count"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      <footer className="footer">
        <p>Built with precision & style</p>
      </footer>
    </main>
  );
}

export default App;
