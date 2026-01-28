import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();   
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const getUsers = () =>
    JSON.parse(localStorage.getItem("users")) || [];

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    const users = getUsers();
    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("Account already exists. Please login.");
      setMode("login");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    

    alert("Signup successful. Please login.");
    setMode("login");
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleLogin = () => {
    const users = getUsers();
    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      alert("Account not found. Please register first.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("username", user.name); // ✅ ADD THIS LINE




    // TEMP redirect (dashboard comes next stage)
    navigate("/dashboard");

  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="logo">
          <span className="icon">🧠</span>
          <span className="icon">📘</span>
        </div>

        <h1>AI Study Buddy</h1>
        <p className="subtitle">ML-Powered Adaptive Learning</p>
        <p className="stack">AI Buddy • Adaptive ML • Analytics</p>

        <div className="toggle">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={mode === "signup" ? "active" : ""}
            onClick={() => setMode("signup")}
          >
            Sign Up
          </button>
        </div>

        {mode === "signup" && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button
          className="submit-btn"
          onClick={mode === "login" ? handleLogin : handleSignup}
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
