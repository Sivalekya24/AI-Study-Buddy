import TopBar from "../components/TopBar";
import StudyTimer from "../components/StudyTimer";
import FeatureCard from "../components/FeatureCard";
import "../styles/dashboard.css";


import { FiHelpCircle } from "react-icons/fi";
import { HiOutlineDocumentText } from "react-icons/hi";
import { GiBrain } from "react-icons/gi";
import { BsLightningCharge } from "react-icons/bs";

export default function Dashboard() {
  const username = localStorage.getItem("username") || "User";
  return (
    <div className="dashboard-page">
      {/* 1. Header */}
      <TopBar username={username} />
      

      {/* 2. Stats */}
      <div className="stats-section">
        <div className="stat streak">
          <h1>0</h1>
          <p>Day Streak</p>
        </div>
        <div className="stat goal">
          <h1>0/5</h1>
          <p>Weekly Goal</p>
        </div>
        <div className="stat score">
          <h1>0%</h1>
          <p>Avg Score</p>
        </div>
      </div>

      {/* 3. Timer */}
      <StudyTimer />

      {/* 4. Branding */}
      <div className="brand-section">
        <h1>AI Study Buddy</h1>
        <p>ML-Powered Adaptive Learning Platform</p>
      </div>

      {/* FEATURE CARDS */}
      <div className="features-grid">
        <FeatureCard
          title="Explain Concept"
          subtitle="AI-powered explanations"
          icon={FiHelpCircle}
          color="#3B82F6"
          route="/explain"
        />

        <FeatureCard
          title="Summarize Notes"
          subtitle="ML text summarization"
          icon={HiOutlineDocumentText}
          color="#22C55E"
          route="/summarize"
        />

        <FeatureCard
          title="Generate Quiz"
          subtitle="Adaptive AI questions"
          icon={GiBrain}
          color="#A855F7"
          route="/quiz"
        />

        <FeatureCard
          title="Flashcards"
          subtitle="Smart repetition"
          icon={BsLightningCharge}
          color="#F97316"
          route="/flashcards"
        />
      </div>

    </div>
  
  );
}
