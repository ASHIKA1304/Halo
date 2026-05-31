import Topbar from "../components/Topbar";
import "../styles/settings.css";

export default function Settings() {
  return (
    <>
      <Topbar />

      <h1>Settings</h1>

      <div className="settings-box">
        <label>Critical Temperature Threshold</label>
        <input type="number" placeholder="Enter temperature" />

        <label>Alert Notifications</label>
        <select>
          <option>Enabled</option>
          <option>Disabled</option>
        </select>

        <button type="button">Save Settings</button>
      </div>
    </>
  );
}
