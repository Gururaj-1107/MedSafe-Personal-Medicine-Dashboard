import { Bar } from "react-chartjs-2";

export default function ExpiringSoonChart({ count }) {
  const data = {
    labels: ["Expiring Soon"],
    datasets: [
      {
        label: "Medicines",
        data: [count],
        backgroundColor: "#facc15",
        borderRadius: 8,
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
      <h3>Expiring Soon</h3>
      <Bar data={data} options={options} />
    </div>
  );
}
