import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { findSupervisor } from "../auth/supervisors";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const [supervisorId, setSupervisorId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    const redirectTo = location.state?.from || "/";
    return <Navigate to={redirectTo} replace />;
  }

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supervisor = findSupervisor(supervisorId, password);

    if (!supervisor) {
      setError(
        "Invalid Supervisor ID or password. Only company-issued credentials are accepted."
      );
      setLoading(false);
      return;
    }

    login(supervisor);
    const redirectTo = location.state?.from || "/";
    navigate(redirectTo, { replace: true });
  };

  const fillDemo = () => {
    setSupervisorId("HALO-SUP-001");
    setPassword("HALO@2026#Secure");
    setError("");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-brand">HALO</div>
        <h1>Supervisor Login</h1>
        <p className="subtitle">
          You must log in before accessing the dashboard and other pages.
        </p>

        <div className="login-notice">
          <strong>Authorized access only</strong>
          <p>
            Accounts are created by HALO administration. New users cannot
            register.
          </p>
        </div>

        <div className="login-credentials">
          <strong>Company test account</strong>
          <p>
            ID: <code>HALO-SUP-001</code>
            <br />
            Password: <code>HALO@2026#Secure</code>
          </p>
          <button type="button" className="demo-fill-btn" onClick={fillDemo}>
            Use test credentials
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label htmlFor="supervisor-id">Supervisor ID</label>
          <input
            id="supervisor-id"
            type="text"
            placeholder="e.g. HALO-SUP-001"
            value={supervisorId}
            onChange={(e) => setSupervisorId(e.target.value)}
            autoComplete="username"
            required
            disabled={loading}
          />

          <label htmlFor="password">Company Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter company password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Verifying…" : "Login to dashboard"}
          </button>
        </form>

        {error && <p className="message error">{error}</p>}

        <p className="login-help">
          After login you can open Dashboard, Monitoring, Alerts, Analytics, and
          more from the sidebar.
        </p>
      </div>
    </div>
  );
}
