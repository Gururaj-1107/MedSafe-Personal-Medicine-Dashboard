import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ setPage }) {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="navbar">
      <h2 className="logo">🩺 MedSafe</h2>

      <div className="nav-actions">
        <button onClick={() => setPage("dashboard")} className="nav-btn">
          Dashboard
        </button>

        <button onClick={() => setPage("add")} className="nav-btn">
          Add
        </button>

        <button onClick={() => setPage("buy")} className="nav-btn">
          Buy
        </button>

        <button onClick={() => setPage("list")} className="nav-btn">
          My Medicines
        </button>

        {/* 🌙 / ☀️ DARK MODE TOGGLE */}
        <button onClick={toggleTheme} className="nav-btn">
          {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* 🔴 LOGOUT */}
        <button onClick={logout} className="nav-btn logout">
          Logout
        </button>
      </div>
    </div>
  );
}
