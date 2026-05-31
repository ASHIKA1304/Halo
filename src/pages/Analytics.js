import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import Topbar from "../components/Topbar";

import "../styles/analytics.css";

const WORKERS = [
  { name: "Ravi", workHours: 9.5, exertion: 72, temp: 37.0, heartRate: 82 },
  { name: "Arun", workHours: 11.2, exertion: 91, temp: 39.5, heartRate: 115 },
  { name: "Kumar", workHours: 10.8, exertion: 88, temp: 38.9, heartRate: 108 },
  { name: "Priya", workHours: 8.0, exertion: 58, temp: 36.8, heartRate: 78 },
  { name: "Suresh", workHours: 12.1, exertion: 94, temp: 39.2, heartRate: 112 },
  { name: "Meena", workHours: 7.5, exertion: 52, temp: 36.5, heartRate: 74 },
  { name: "Vikram", workHours: 10.2, exertion: 85, temp: 38.4, heartRate: 102 },
  { name: "Deepa", workHours: 9.0, exertion: 68, temp: 37.4, heartRate: 86 },
];

function heatStrokeRisk(temp, heartRate) {
  const tempScore = Math.min(100, Math.max(0, (temp - 36) * 45));
  const hrScore = Math.min(100, Math.max(0, (heartRate - 70) * 1.8));
  return Math.round(tempScore * 0.65 + hrScore * 0.35);
}

function workloadScore(workHours, exertion) {
  return Math.round(workHours * 6 + exertion * 0.4);
}

const chartData = WORKERS.map((w) => ({
  name: w.name,
  workload: workloadScore(w.workHours, w.exertion),
  heatRisk: heatStrokeRisk(w.temp, w.heartRate),
  workHours: w.workHours,
  temp: w.temp,
  heartRate: w.heartRate,
}));

const scatterData = WORKERS.map((w) => ({
  name: w.name,
  workload: workloadScore(w.workHours, w.exertion),
  heatRisk: heatStrokeRisk(w.temp, w.heartRate),
  size: w.workHours * 8,
}));

function riskColor(risk) {
  if (risk >= 75) return "#ef4444";
  if (risk >= 50) return "#f59e0b";
  return "#22c55e";
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{row.name}</strong>
      <p>Workload score: {row.workload}</p>
      <p>Heat stroke risk: {row.heatRisk}%</p>
      {row.temp != null && <p>Body temp: {row.temp}°C</p>}
      {row.heartRate != null && <p>Heart rate: {row.heartRate} BPM</p>}
      {row.workHours != null && <p>Hours worked: {row.workHours}h</p>}
    </div>
  );
}

export default function Analytics() {
  const hardestWorker = useMemo(
    () => [...chartData].sort((a, b) => b.workload - a.workload)[0],
    []
  );

  const highestHeatRisk = useMemo(
    () => [...chartData].sort((a, b) => b.heatRisk - a.heatRisk)[0],
    []
  );

  const atRiskWhileWorkingHard = useMemo(
    () =>
      chartData.filter((w) => w.workload >= 80 && w.heatRisk >= 60),
    []
  );

  const avgTemp =
    WORKERS.reduce((sum, w) => sum + w.temp, 0) / WORKERS.length;
  const criticalCount = chartData.filter((w) => w.heatRisk >= 75).length;
  const safeCount = chartData.filter((w) => w.heatRisk < 50).length;

  return (
    <>
      <Topbar />

        <h1>Analytics</h1>
        <p className="analytics-subtitle">
          Compare workload vs heat stroke risk to spot who is pushing hardest and who needs intervention.
        </p>

        <div className="analytics-cards">
          <div className="analytics-card">
            <h2>Average Temperature</h2>
            <p>{avgTemp.toFixed(1)}°C</p>
          </div>

          <div className="analytics-card">
            <h2>Critical Heat Risk</h2>
            <p>{criticalCount}</p>
          </div>

          <div className="analytics-card">
            <h2>Safe Workers</h2>
            <p>{safeCount}</p>
          </div>
        </div>

        <div className="analytics-insights">
          <div className="insight-card insight-work">
            <span className="insight-label">Worked hardest</span>
            <strong>{hardestWorker.name}</strong>
            <p>Workload score {hardestWorker.workload} · {hardestWorker.workHours}h shift</p>
          </div>

          <div className="insight-card insight-heat">
            <span className="insight-label">Highest heat stroke risk</span>
            <strong>{highestHeatRisk.name}</strong>
            <p>{highestHeatRisk.heatRisk}% risk · {highestHeatRisk.temp}°C · {highestHeatRisk.heartRate} BPM</p>
          </div>

          {atRiskWhileWorkingHard.length > 0 && (
            <div className="insight-card insight-alert">
              <span className="insight-label">High workload + high heat risk</span>
              <strong>{atRiskWhileWorkingHard.map((w) => w.name).join(", ")}</strong>
              <p>These workers need rest, hydration, or cooling immediately.</p>
            </div>
          )}
        </div>

        <div className="chart-panel">
          <h2>Workload vs heat stroke risk by worker</h2>
          <p className="chart-desc">
            Taller red bars = higher heat stroke risk. Blue bars = how hard each person worked today.
          </p>
          <ResponsiveContainer width="100%" height={360}>
            <BarChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                label={{
                  value: "Score",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#94a3b8",
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: "#e2e8f0" }} />
              <Bar dataKey="workload" name="Workload" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="heatRisk" name="Heat stroke risk %" radius={[6, 6, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={riskColor(entry.heatRisk)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-panel">
          <h2>Who worked hard but runs hot? (scatter view)</h2>
          <p className="chart-desc">
            Top-right = worked very hard with dangerous heat levels. Bottom-left = lighter load, lower risk.
          </p>
          <ResponsiveContainer width="100%" height={340}>
            <ScatterChart margin={{ top: 12, right: 24, left: 8, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                type="number"
                dataKey="workload"
                name="Workload"
                tick={{ fill: "#94a3b8" }}
                label={{ value: "Workload score", position: "bottom", fill: "#94a3b8" }}
              />
              <YAxis
                type="number"
                dataKey="heatRisk"
                name="Heat risk"
                tick={{ fill: "#94a3b8" }}
                label={{
                  value: "Heat stroke risk %",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#94a3b8",
                }}
              />
              <ZAxis type="number" dataKey="size" range={[120, 520]} />
              <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={scatterData} name="Workers">
                {scatterData.map((entry) => (
                  <Cell key={entry.name} fill={riskColor(entry.heatRisk)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="scatter-legend">
            {scatterData.map((w) => (
              <span key={w.name} className="scatter-tag" style={{ borderColor: riskColor(w.heatRisk) }}>
                {w.name}
              </span>
            ))}
          </div>
        </div>

        <div className="chart-panel">
          <h2>Worker ranking</h2>
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Worker</th>
                <th>Hours</th>
                <th>Workload</th>
                <th>Temp</th>
                <th>Heart rate</th>
                <th>Heat stroke risk</th>
                <th>Flag</th>
              </tr>
            </thead>
            <tbody>
              {[...chartData]
                .sort((a, b) => b.heatRisk - a.heatRisk)
                .map((w) => (
                  <tr key={w.name}>
                    <td>{w.name}</td>
                    <td>{w.workHours}h</td>
                    <td>{w.workload}</td>
                    <td>{w.temp}°C</td>
                    <td>{w.heartRate} BPM</td>
                    <td>
                      <span className="risk-pill" style={{ background: riskColor(w.heatRisk) }}>
                        {w.heatRisk}%
                      </span>
                    </td>
                    <td>
                      {w.heatRisk >= 75 && <span className="flag critical">Heat stroke risk</span>}
                      {w.workload >= 85 && w.heatRisk < 75 && (
                        <span className="flag hard">High workload</span>
                      )}
                      {w.heatRisk < 50 && w.workload < 70 && (
                        <span className="flag safe">Stable</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
    </>
  );
}
