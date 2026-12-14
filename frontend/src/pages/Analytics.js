import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useNavigate } from "react-router-dom";

// Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Analytics() {
  const [summary, setSummary] = useState({
    yet: 0,
    progress: 0,
    completed: 0,
  });

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/");
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks/analytics/summary",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSummary(res.data);
    } catch (err) {
      console.error("Analytics error:", err);
    }
  };

  const chartData = {
    labels: ["Yet To Start", "In Progress", "Completed"],
    datasets: [
      {
        label: "Tasks",
        data: [
          summary.yet || 0,
          summary.progress || 0,
          summary.completed || 0,
        ],
        backgroundColor: [
          "#facc15", // yellow
          "#3b82f6", // blue
          "#22c55e", // green
        ],
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },
      y: {
        ticks: {
          color: "white",
        },
      },
    },
  };

  return (
    <div className="p-10 min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white">
      <h2 className="text-3xl font-bold mb-8">Task Analytics 📊</h2>

      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}