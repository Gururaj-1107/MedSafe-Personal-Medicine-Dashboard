import { Doughnut } from "react-chartjs-2";

export default function TotalMedicinesChart({ total }) {
  const data = {
    labels: ["Medicines"],
    datasets: [
      {
        data: [total],
        backgroundColor: ["#3b82f6"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%",
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="card">
      <h3>Total Medicines</h3>
      <Doughnut data={data} options={options} />
    </div>
  );
}
