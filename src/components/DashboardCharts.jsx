import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function DashboardCharts({
  total,
  expiringSoon,
  expired,
}) {
  const doughnutData = {
    labels: ["Safe", "Expiring Soon", "Expired"],
    datasets: [
      {
        data: [
          total - expiringSoon - expired,
          expiringSoon,
          expired,
        ],
        backgroundColor: [
          "#22c55e", // green
          "#fb923c", // 🔶 ORANGE (was yellow)
          "#ef4444", // red
        ],
        borderWidth: 0,
      },
    ],
  };

  const barData = {
    labels: ["Total", "Expiring Soon", "Expired"],
    datasets: [
      {
        label: "Medicines",
        data: [total, expiringSoon, expired],
        backgroundColor: [
          "#3b82f6", // blue
          "#fb923c", // 🔶 ORANGE
          "#ef4444", // red
        ],
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 🔑 allows size control
    plugins: {
      legend: {
        labels: { color: "#cbd5f5" },
      },
    },
    scales: {
      x: { ticks: { color: "#cbd5f5" } },
      y: { ticks: { color: "#cbd5f5" } },
    },
  };

  return (
    <div className="charts-wrapper">
      <div className="chart-card small-chart">
        <h3>Expiry Distribution</h3>
        <Doughnut data={doughnutData} options={options} />
      </div>

      <div className="chart-card small-chart">
        <h3>Medicine Overview</h3>
        <Bar data={barData} options={options} />
      </div>
    </div>
  );
}
