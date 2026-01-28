import { useNavigate } from "react-router-dom";

export default function TopBar({ username }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();      // remove user session
    navigate("/login");        // go to login page
  };

  return (
    <div className="topbar">
      <div>
        <h3>Welcome back,</h3>
        <h2>{username}</h2>
      </div>

      <div>
        <button className="ai-btn" onClick={() => navigate("/aipanel")}>🤖AI Panel</button>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
