import { Line } from "react-chartjs-2";

export default function ExpiredChart({ count }) {
  const data = {
    labels: ["Expired"],
    datasets: [
      {
        label: "Expired Medicines",
        data: [count],
        fill: true,
        backgroundColor: "rgba(239, 68, 68, 0.25)",
        borderColor: "#ef4444",
        tension: 0.4,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
      },
    },
  };

  return (
    <div className="card">
      <h3>Expired</h3>
      <Line data={data} options={options} />
    </div>
  );
}
