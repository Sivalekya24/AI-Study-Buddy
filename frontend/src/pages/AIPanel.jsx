import { BsCpu, BsLightning, BsActivity } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import "../styles/aipanel.css";

export default function AIPanel() {
  const navigate = useNavigate();
  
  const [tokens, setTokens] = useState(0);
const [avgScore, setAvgScore] = useState(0);
const [sessions, setSessions] = useState(0);
const [avgTime, setAvgTime] = useState("0ms");
useEffect(() => {
  setTokens(localStorage.getItem("totalTokens") || 0);
  setAvgScore(localStorage.getItem("avgScore") || 0);
  setSessions(localStorage.getItem("weeklySessions") || 0);
  setAvgTime(localStorage.getItem("avgTime") || "0ms");
}, []);


  return (
    <div className="aipanel-page">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
  ← Back
</button>

      {/* HEADER */}
      <div className="ai-header">
        <h1>
          <BsCpu /> AI/ML Intelligence Panel
        </h1>
        <p>Real-time AI metrics and ML insights</p>
      </div>

      {/* CONTENT */}
      <div className="ai-content">
        <div className="ai-grid">
          {/* PERFORMANCE */}
          <div className="ai-card">
            <h2>
              <BsActivity /> AI Model Performance
            </h2>

            <div className="metric-box">
              <div className="metric-title">Model</div>
              <div className="metric-value">Claude Sonnet 4</div>
            </div>

            <div className="metric-box green">
              <div className="metric-title">Avg Processing Time</div>
             <div className="metric-value">{avgTime}</div>

              <div className="progress">
                <div className="progress-fill" />
              </div>
            </div>

            <div className="metric-box purple">
              <div className="metric-title">Total Tokens</div>
              <div className="metric-value">{tokens}</div>

            </div>
          </div>

          {/* ADAPTIVE LEARNING */}
          <div className="ai-card">
            <h2>
              <BsLightning /> ML Adaptive Learning
            </h2>
           <p>
              Sessions Completed: <strong>{sessions}</strong><br />
               Average Score: <strong>{avgScore}%</strong>
          </p>

          </div>
        </div>

        {/* RECOMMENDATIONS */}
        <div className="recommendation-card">
          <h2>🧠 ML-Powered Recommendations</h2>
          <p>
            {sessions >= 5
              ? "You are ready for personalized recommendations 🚀"
              : "Complete more sessions to unlock recommendations"}
          </p>
        </div>
      </div>
    </div>
  );
}
