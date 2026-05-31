import Topbar from "../components/Topbar";
import "../styles/devices.css";

export default function Devices() {
  return (
    <>
      <Topbar />

      <h1>Device Management</h1>

      <table>
        <thead>
          <tr>
            <th>Device ID</th>
            <th>Worker</th>
            <th>Status</th>
            <th>Battery</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>HALO-01</td>
            <td>Ravi</td>
            <td className="online">Online</td>
            <td>89%</td>
          </tr>
          <tr>
            <td>HALO-02</td>
            <td>Arun</td>
            <td className="offline">Offline</td>
            <td>12%</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
