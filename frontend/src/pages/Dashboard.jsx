import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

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

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);

        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };

        // Dashboard stats
        const { data } = await axios.get(
          `${API_URL}/api/admin/dashboard`,
          config
        );
        setStats(data);

        // Monthly revenue
        const { data: revenueData } = await axios.get(
          `${API_URL}/api/admin/revenue/monthly`,
          config
        );

        const chartData = MONTHS_AR.map((month, index) => ({
          month,
          revenue: revenueData.revenueByMonth?.[index + 1] || 0,
        }));

        setMonthlyRevenue(chartData);

        // Recent messages
        try {
          const { data: messagesData } = await axios.get(
            `${API_URL}/api/admin/messages?limit=5`,
            config
          );
          setMessages(messagesData || []);
        } catch {
          setMessages([]);
        }

        setError(null);
      } catch (err) {
        if (err.response?.status === 403)
          setError("❌ غير مصرح لك بالدخول");
        else if (err.response?.status === 401)
          setError("❌ يجب تسجيل الدخول");
        else setError("❌ فشل تحميل لوحة التحكم");

        setStats(null);
        setMonthlyRevenue([]);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [API_URL, token]);

  if (loading)
    return <div className="p-6">⏳ جاري تحميل لوحة التحكم...</div>;

  if (error)
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="p-6 space-y-6" dir="rtl">
      <h1 className="text-3xl font-bold">لوحة تحكم المدير</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <StatCard title="المستخدمون" value={stats?.users} />
        <StatCard title="الكتب" value={stats?.books} />
        <StatCard title="الطلبات" value={stats?.orders} />
        <StatCard title="الرسائل" value={stats?.messages} />
        <StatCard
          title="إجمالي الإيرادات"
          value={`${stats?.revenue?.toFixed(2) || 0} $`}
        />
      </div>

      {/* Monthly Revenue */}
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-semibold mb-4">الإيرادات الشهرية</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#4f46e5"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Messages */}
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-semibold mb-4">آخر الرسائل</h2>

        {messages.length === 0 ? (
          <p className="text-gray-500">لا توجد رسائل</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-right">الاسم</th>
                <th className="p-2 text-right">البريد</th>
                <th className="p-2 text-right">الرسالة</th>
                <th className="p-2 text-right">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg._id} className="border-t">
                  <td className="p-2">{msg.name}</td>
                  <td className="p-2">{msg.email}</td>
                  <td className="p-2 truncate max-w-xs">
                    {msg.message}
                  </td>
                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${
                        msg.isRead ? "bg-gray-500" : "bg-green-600"
                      }`}
                    >
                      {msg.isRead ? "مقروءة" : "جديدة"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* Small reusable card */
function StatCard({ title, value }) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-sm font-semibold text-gray-600">{title}</h2>
      <p className="text-2xl font-bold">{value || 0}</p>
    </div>
  );
}
