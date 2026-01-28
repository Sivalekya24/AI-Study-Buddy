// src/utils/aiMetrics.js
export function updateAIMetrics({
  score = null,
  tokens = 0,
  time = "0ms"
}) {
  const sessions = Number(localStorage.getItem("weeklySessions")) || 0;
  const totalTokens = Number(localStorage.getItem("totalTokens")) || 0;

  localStorage.setItem("weeklySessions", sessions + 1);
  localStorage.setItem("totalTokens", totalTokens + tokens);
  localStorage.setItem("avgTime", time);

  if (score !== null) {
    localStorage.setItem("avgScore", score);
  }
}
