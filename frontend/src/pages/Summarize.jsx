import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiTag, FiFileText } from "react-icons/fi";
import "../styles/summarize.css";
import { trackSession } from "../utils/activityTracker";
import { updateAIMetrics } from "../utils/aiMetrics";

export default function Summarize() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!notes.trim()) return;

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:5000/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ notes }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to summarize");
      }

      setResult(data.summary);
      trackSession();
      updateAIMetrics({
      tokens: 400,
      time: "120ms"
    });
    } catch (err) {
      setError(err.message || "Backend not reachable");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="summarize-page">

      {/* Back */}
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        <FiArrowLeft /> Back to Home
      </button>

      {/* Card */}
      <div className="summarize-card">

        {/* Header */}
        <div className="summarize-header">
          <div className="icon-box green">
            <FiFileText size={26} color="#fff" />
          </div>

          <div>
            <h1>Summarize Notes</h1>
            <p>ML text summarization</p>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          placeholder="Paste your study notes here..."
           value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {/* Tags */}
        <label>Add Tags (optional)</label>
        <div className="tag-input">
          <input placeholder="Add tag (e.g., Biology)" />
          <button>
            <FiTag />
          </button>
        </div>

        {/* Generate */}
        <button
          className={`generate-btn ${notes.trim() ? "active" : ""}`}
          onClick={handleGenerate}
          disabled={!notes.trim() || loading}
        >
          {loading ? "Summarizing..." : "Generate with AI"}
        </button>

        {/* Error */}
        {error && <p className="error-text">{error}</p>}

        {/* Result */}
        {result && (
          <div className="result-box green">
            <h3>Summary</h3>
            {result.split("\n").map(
              (line, index) =>
                line.trim() && (
                  <p key={index} className="result-line">
                    {line}
                  </p>
                )
            )}
          </div>
        )}
      </div>
    </div>
  );
}