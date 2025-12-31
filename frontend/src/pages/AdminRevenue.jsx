import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

export default function AdminRevenue() {
  const [revenueData, setRevenueData] = useState({
    totalRevenue: 0,
    revenueByMonth: {},
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  useEffect(() => {
    const fetchRevenue = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await axios.get(`${API_URL}/api/admin/revenue`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setRevenueData({
          totalRevenue: data.totalRevenue || 0,
          revenueByMonth: data.revenueByMonth || {},
        });
      } catch (err) {
        console.error(err);
        if (err.response?.status === 403) {
          setError("❌ غير مصرح لك بالوصول");
        } else if (err.response?.status === 401) {
          setError("❌ يجب تسجيل الدخول أولاً");
        } else {
          setError("❌ فشل تحميل بيانات الإيرادات");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRevenue();
  }, [API_URL, token]);

  if (loading)
    return <div className="p-6">⏳ جاري تحميل بيانات الإيرادات...</div>;

  if (error)
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  const chartData = {
    labels: MONTHS_AR,
    datasets: [
      {
        label: "الإيرادات",
        data: MONTHS_AR.map(
          (_, index) => revenueData.revenueByMonth[index + 1] || 0
        ),
        backgroundColor: "rgba(79, 70, 229, 0.7)", // indigo
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 14 } },
      },
      title: {
        display: true,
        text: "الإيرادات الشهرية",
        font: { size: 18 },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y.toLocaleString()} جنيه`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => `${value.toLocaleString()} جنيه`,
        },
      },
    },
  };

  return (
    <div className="p-6 space-y-6" dir="rtl">
      <h1 className="text-3xl font-bold">الإيرادات</h1>

      {/* Total Revenue Card */}
      <div className="bg-white p-6 rounded shadow">
        <p className="text-gray-500 text-sm mb-1">إجمالي الإيرادات</p>
        <p className="text-3xl font-bold text-indigo-600">
          {revenueData.totalRevenue.toLocaleString()} جنيه
        </p>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-xl font-bold mb-4">📊 الإيرادات حسب الشهر</h3>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
