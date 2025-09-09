import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
);

const FiveDayForecastChart = ({ chartData }) => {
 const days = chartData.map((item) => item.day);
  const temps = chartData.map((item) => item.temp);
  const data = {
    labels: days,
    datasets: [
      {
        data: temps,
        borderColor: "rgba(255, 255, 255, 0.7)",
        pointBorderColor: "#fff",
        pointBackgroundColor: "#fff",
        pointRadius: 2,
        pointHoverRadius: 2,
        pointHoverBackgroundColor: "#fff",
        borderWidth: 1,
        tension: 0, 
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
      },
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
       min: Math.min(...temps) - 10,
        max: Math.max(...temps) + 10,
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <Line data={data} options={options} />
    </div>
  );
};

export default FiveDayForecastChart;
