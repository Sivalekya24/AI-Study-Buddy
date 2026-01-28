import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBolt } from "react-icons/fa";
import { IoPricetagOutline, IoArrowBackOutline } from "react-icons/io5";
import "../styles/flashcards.css";
import { updateAIMetrics } from "../utils/aiMetrics";

export default function Flashcards() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(6);
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateFlashcards = async () => {
    setLoading(true);
    setCards([]);
    setCurrent(0);
    setFlipped(false);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, count })
      });

      const data = await res.json();
      setCards(JSON.parse(data.flashcards));
      updateAIMetrics({
  tokens: 600,
  time: "200ms"
});

    } catch (err) {
      alert("Failed to generate flashcards");
    }

    setLoading(false);
  };

  const nextCard = () => {
    if (current < cards.length - 1) {
      setCurrent(current + 1);
      setFlipped(false);
    }
  };

  const prevCard = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setFlipped(false);
    }
  };
  return (
    <div className="flashcards-page">
      {/* Back */}
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        <IoArrowBackOutline /> Back to Home
      </button>

      {/* Card */}
      <div className="flashcards-card">
        {/* Header */}
        <div className="flashcards-header">
          <div className="icon-box">
            <FaBolt />
          </div>
          <div>
            <h1>Flashcards</h1>
            <p>Smart repetition</p>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          placeholder="Enter a topic (e.g., Spanish vocabulary)..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

         <label>No. of Cards</label>
      <input
        type="number"
        min="1"
        max="100"
        value={count}
        onChange={(e) => setCount(e.target.value)}
      />

        {/* Generate */}
        <button
        className={`generate-btn ${topic ? "active-orange" : ""}`}
        disabled={!topic || loading}
        onClick={generateFlashcards}
      >
        {loading ? "Generating..." : "Generate Flashcards"}
      </button>

      {/* Flashcard UI */}
      {cards.length > 0 && (
        <div className="card-wrapper">

          <p className="card-count">
            Card {current + 1} of {cards.length}
          </p>

          <div
            className={`flashcard ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped(!flipped)}
          >
            {!flipped ? (
              <>
                <span className="label">QUESTION</span>
                <h2>{cards[current].question}</h2>
                <p className="hint">Click to flip</p>
              </>
            ) : (
              <>
                <span className="label">ANSWER</span>
                <p>{cards[current].answer}</p>
              </>
            )}
          </div>

          <div className="controls">
            <button onClick={prevCard} disabled={current === 0}>
              ← Previous
            </button>

            <button onClick={() => setFlipped(!flipped)}>
              ↻ Flip
            </button>

            <button onClick={nextCard} disabled={current === cards.length - 1}>
              Next →
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
