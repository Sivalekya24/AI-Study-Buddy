import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiTag } from "react-icons/fi";

import { GiBrain } from "react-icons/gi";
import { updateAIMetrics } from "../utils/aiMetrics";

import "../styles/quiz.css";

export default function Quiz() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [limit, setLimit] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    if (!topic) return;

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          level: difficulty.toLowerCase(),
          limit
        })
      });

      const data = await res.json();
      setResult(data.quiz);
      updateAIMetrics({
  score: finalScore,
  tokens: 1200,
  time: "300ms"
});

    } catch {
      setResult("⚠️ Backend is not reachable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quiz-page">

      {/* Back */}
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        <FiArrowLeft /> Back to Home
      </button>

      {/* Card */}
      <div className="quiz-card">

        {/* Header */}
        <div className="quiz-header">
          <div className="icon-box purple">
            <GiBrain size={26} color="#fff" />
          </div>

          <div>
            <h1>Generate Quiz</h1>
            <p>Adaptive AI questions</p>
          </div>
        </div>

        {/* Topic */}
        <textarea
          placeholder="Enter a topic (e.g., World War II)..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

       {/* Question Count */}
        <label>Number of Questions</label>
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        >
          <option value={5}>5 Questions</option>
          <option value={10}>10 Questions</option>
          <option value={20}>20 Questions</option>
          <option value={30}>30 Questions</option>
          <option value={50}>50 Questions</option>
          <option value={80}>80 Questions</option>
        </select>

        <label>Difficulty Level</label>

<div className="difficulty">
  {["Beginner", "Medium", "Advanced"].map((level) => (
    <button
      key={level}
      className={difficulty === level ? "active" : ""}
      onClick={() => setDifficulty(level)}
    >
      {level}
    </button>
  ))}
</div>


       {/* Generate */}
        <button
          className={`generate-btn violet ${topic ? "active" : ""}`}
          disabled={!topic || loading}
          onClick={handleGenerate}
        >
          {loading ? "Generating..." : "Generate with AI"}
        </button>

        {/* Result */}
        {result && (
          <div className="result-box violet">
            <h3>Quiz</h3>
            <pre>{result}</pre>
          </div>
        )}

      </div>
    </div>
  );
}
