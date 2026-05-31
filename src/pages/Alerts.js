import Topbar from "../components/Topbar";
import "../styles/alerts.css";

export default function Alerts() {
  return (
    <>
      <Topbar />

      <h1>Alerts & Notifications</h1>

      <div className="alert critical-alert">
        ⚠ Arun is in CRITICAL condition
      </div>

      <div className="alert warning-alert">
        ⚠ High temperature detected
      </div>

      <div className="alert offline-alert">
        ⚠ Device HALO-03 disconnected
      </div>
    </>
  );
}
