import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiTag } from "react-icons/fi";
import { FiHelpCircle } from "react-icons/fi";
import "../styles/explain.css";
import { trackSession } from "../utils/activityTracker";
import { updateAIMetrics } from "../utils/aiMetrics";




export default function Explain() {
  const navigate = useNavigate();

  const [topic, setTopic] = useState("");
  const [tag, setTag] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic) {
      alert("Please enter a concept");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:5000/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: topic,
          level: difficulty.toLowerCase(),
          tag: tag,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResult(data.result);
      }
      trackSession
      updateAIMetrics({
      tokens: 500,
      time: "150ms"
    });
    } catch (err) {
      setError("Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="explain-page">

      {/* Back */}
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        <FiArrowLeft /> Back to Home
      </button>

      {/* Card */}
      <div className="explain-card">

        {/* Header */}
        <div className="explain-header">
          <div className="icon-box blue">
            <FiHelpCircle size={26} color="#fff" />
          </div>

          <div>
            <h1>Explain Concept</h1>
            <p>AI-powered explanations</p>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          placeholder="Enter a concept (e.g., photosynthesis)..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        {/* Tags */}
        <label>Add Tags (optional)</label>
        <div className="tag-input">
          <input placeholder="Add tag (e.g., Biology)" value={tag} onChange={(e) => setTag(e.target.value)} />
          <button>
            <FiTag />
          </button>
        </div>

        {/* Difficulty */}
        <label>Difficulty Level</label>
        <div className="difficulty">
          {["Beginner", "Medium", "Advanced"].map(level => (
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
          className={`generate-btn ${topic ? "active" : ""}`}
          disabled={!topic || loading}
          onClick={handleGenerate}
        >
          {loading ? "Generating..." : "Generate with AI"}
         
        </button>
       {/* ERROR */}
        {error && <p className="error-text">{error}</p>}
        {/* inside generate function AFTER success */}
          

        {/* RESULT OUTPUT */}
        {result && (
  <div className="result-box">
    <h3>Explanation</h3>

    {result.split("\n").map((line, index) => (
      line.trim() && (
        <p key={index} className="result-line">
          {line}
        </p>
      )
    ))}
  </div>
)}
   
    </div>
    </div>
  );
}
