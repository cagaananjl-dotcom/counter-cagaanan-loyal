import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const changeCount = (amount: number) => {
    setCount((currentCount) => currentCount + amount);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowUp" || event.key === "+") changeCount(step);
      if (event.key === "ArrowDown" || event.key === "-") changeCount(-step);
      if (event.key.toLowerCase() === "r") setCount(0);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [step]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Cagaanan home">
          <span className="wordmark-mark">+</span>
          <span>cagaanan<span className="wordmark-number">02</span></span>
        </a>
        <div className="live-indicator"><span /> live session</div>
      </header>
      <section className="hero" aria-labelledby="page-title">
        <div className="eyebrow"><span>01</span> personal momentum tracker</div>
        <h1 id="page-title">Make it count<span>.</span></h1>
        <p className="intro">A tiny instrument for turning one more into something measurable.</p>
      </section>
      <section className="counter-panel" aria-label="Counter controls">
        <div className="panel-topline">
          <span>current value</span>
          <button className="reset-button" onClick={() => setCount(0)}>reset <span>R</span></button>
        </div>
        <div className="counter-display" aria-live="polite">{count.toString().padStart(2, "0")}</div>
        <div className="controls">
          <button className="control-button" onClick={() => changeCount(-step)} aria-label="Decrease count">-</button>
          <div className="step-control">
            <span>step</span>
            <select value={step} onChange={(event) => setStep(Number(event.target.value))} aria-label="Choose increment step">
              <option value="1">01</option><option value="5">05</option><option value="10">10</option>
            </select>
          </div>
          <button className="control-button control-button-primary" onClick={() => changeCount(step)} aria-label="Increase count">+</button>
        </div>
        <div className="panel-footer"><span>up / down to adjust</span><span>steady progress, one tap at a time</span></div>
      </section>
      <section className="stats-grid" aria-label="Counter details">
        <div><span className="stat-label">status</span><strong>{count === 0 ? "ready" : count > 0 ? "in motion" : "rewinding"}</strong></div>
        <div><span className="stat-label">direction</span><strong>{count === 0 ? "neutral" : count > 0 ? "forward" : "backward"}</strong></div>
        <div><span className="stat-label">session id</span><strong>CG-0202</strong></div>
      </section>
      <footer className="footer"><span>built for small wins</span><span>2026 / v1.0</span></footer>
    </main>
  );
}

export default App;


