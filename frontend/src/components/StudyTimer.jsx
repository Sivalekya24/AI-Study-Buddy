import "../styles/timer.css";

import { useState } from "react";

export default function StudyTimer() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const startTimer = () => {
    if (running) return;
    setRunning(true);

    const interval = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetTimer = () => {
    setTime(25 * 60);
    setRunning(false);
  };

  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <div className="timer-card">
  <div className="timer-left">
    <h2>Study Timer (Pomodoro)</h2>
    <p>Stay focused with 25-minute sessions</p>
  </div>

  <div className="timer-right">
    <span className="timer-time">25:00</span>
    <button className="timer-btn">▶ Start</button>
    <button className="timer-btn reset">⟳</button>
  </div>
</div>

  );
}
