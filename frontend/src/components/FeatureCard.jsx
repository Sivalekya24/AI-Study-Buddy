import { useNavigate } from "react-router-dom";
import "../styles/feature.css";

export default function FeatureCard({ title, subtitle, icon: Icon, color, route }) {
  const navigate = useNavigate();

  return (
    <div className="feature-card" onClick={() => navigate(route)}>
      <div className="icon-box" style={{ backgroundColor: color }}>
        <Icon size={28} color="#fff" />
      </div>

      <h3>{title}</h3>
      <p>{subtitle}</p>
    </div>
  );
}
