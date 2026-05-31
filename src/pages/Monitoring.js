import Topbar from "../components/Topbar";
import "../styles/monitoring.css";

export default function Monitoring() {
  return (
    <>
      <Topbar />

      <h1>Live Monitoring</h1>

      <div className="worker-grid">
        <div className="worker-card">
          <h2>Ravi</h2>
          <p>Temperature: 37°C</p>
          <p>Heart Rate: 82 BPM</p>
          <span className="safe">SAFE</span>
        </div>

        <div className="worker-card">
          <h2>Arun</h2>
          <p>Temperature: 39.5°C</p>
          <p>Heart Rate: 115 BPM</p>
          <span className="critical">CRITICAL</span>
        </div>
      </div>
    </>
  );
}
