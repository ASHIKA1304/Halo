import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "../styles/topbar.css";

export default function Topbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="topbar">
      <h2>Supervisor Dashboard</h2>

      <div className="topbar-actions">
        <div className="profile">
          <span className="profile-name">{user?.name || "Supervisor"}</span>
          <span className="profile-id">{user?.id}</span>
        </div>
        <button type="button" className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
