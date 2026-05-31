import {
  FaHome,
  FaHeartbeat,
  FaBell,
  FaChartBar,
  FaMicrochip,
  FaCog
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h1 className="logo">HALO</h1>

      <nav>

        <Link to="/">
          <FaHome />
          Dashboard
        </Link>

        <Link to="/monitoring">
          <FaHeartbeat />
          Monitoring
        </Link>

        <Link to="/alerts">
          <FaBell />
          Alerts
        </Link>

        <Link to="/analytics">
          <FaChartBar />
          Analytics
        </Link>

        <Link to="/devices">
          <FaMicrochip />
          Devices
        </Link>

        <Link to="/settings">
          <FaCog />
          Settings
        </Link>

      </nav>
    </div>
  );
}