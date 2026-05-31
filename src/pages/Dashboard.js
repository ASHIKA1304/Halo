import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <>
      <Topbar />

      <div className="cards">
        <StatCard title="Total Workers" value="42" color="blue" />
        <StatCard title="Safe" value="35" color="green" />
        <StatCard title="Warning" value="5" color="yellow" />
        <StatCard title="Critical" value="2" color="red" />
      </div>

      <div className="table-section">
        <h2>Live Worker Status</h2>

        <table>
          <thead>
            <tr>
              <th>Worker</th>
              <th>Temperature</th>
              <th>Heart Rate</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ravi</td>
              <td>37°C</td>
              <td>82 BPM</td>
              <td className="safe">Safe</td>
            </tr>
            <tr>
              <td>Arun</td>
              <td>39.5°C</td>
              <td>115 BPM</td>
              <td className="critical">Critical</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
