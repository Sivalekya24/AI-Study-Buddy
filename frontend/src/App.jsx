import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Explain from "./pages/Explain";
import Summarize from "./pages/Summarize";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards";
import AIPanel from "./pages/AIPanel";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/explain" element={<Explain />} />
      <Route path="/summarize" element={<Summarize />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/flashcards" element={<Flashcards />} />
      <Route path="/aipanel" element={<AIPanel />} />


      <Route path="*" element={<Login />} />
    </Routes>
  );
}
