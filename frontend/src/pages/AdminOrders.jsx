import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState("");
  const [summary, setSummary] = useState({
    totalOrders: 0,
    delivered: 0,
    processing: 0,
    canceled: 0,
  });
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(`${API_URL}/api/admin/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const allOrders = Array.isArray(data) ? data : data.orders || [];
      setOrders(allOrders);

      const delivered = allOrders.filter(o => o.status === "تم التسليم").length;
      const processing = allOrders.filter(
        o => o.status !== "تم التسليم" && o.status !== "ملغي"
      ).length;
      const canceled = allOrders.filter(o => o.status === "ملغي").length;

      setSummary({
        totalOrders: allOrders.length,
        delivered,
        processing,
        canceled,
      });
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError("❌ غير مصرح لك بالوصول");
      } else if (err.response?.status === 401) {
        setError("❌ يجب تسجيل الدخول أولاً");
      } else {
        setError("❌ فشل في تحميل الطلبات");
      }
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      setStatusLoading(orderId);
      await axios.put(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
    } catch {
      alert("فشل تحديث حالة الطلب");
    } finally {
      setStatusLoading("");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading)
    return <div className="p-6">⏳ جاري تحميل الطلبات...</div>;

  if (error)
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="p-6 space-y-6" dir="rtl">
      <h1 className="text-3xl font-bold">إدارة الطلبات</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">إجمالي الطلبات</p>
          <h3 className="text-3xl font-bold">{summary.totalOrders}</h3>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">تم التسليم</p>
          <h3 className="text-3xl font-bold text-green-600">
            {summary.delivered}
          </h3>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">قيد المعالجة</p>
          <h3 className="text-3xl font-bold text-yellow-600">
            {summary.processing}
          </h3>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-gray-500">ملغي</p>
          <h3 className="text-3xl font-bold text-red-600">
            {summary.canceled}
          </h3>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <h3 className="text-xl font-bold p-4 border-b">
          🧾 قائمة الطلبات
        </h3>

        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">رقم الطلب</th>
              <th className="p-3 border">الاسم</th>
              <th className="p-3 border">الهاتف</th>
              <th className="p-3 border">الإجمالي</th>
              <th className="p-3 border">الحالة</th>
              <th className="p-3 border">التاريخ</th>
            </tr>
          </thead>

          <tbody>
            {orders.length ? (
              orders.map(order => (
                <tr key={order._id} className="text-center hover:bg-gray-50">
                  <td className="p-2 border font-mono">
                    #{order._id.slice(-6)}
                  </td>
                  <td className="p-2 border">{order.name}</td>
                  <td className="p-2 border">{order.phone}</td>
                  <td className="p-2 border font-bold">
                    {order.total} جنيه
                  </td>
                  <td className="p-2 border">
                    <select
                      className="border rounded px-2 py-1"
                      value={order.status}
                      disabled={statusLoading === order._id}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                    >
                      <option>قيد المعالجة</option>
                      <option>تم التأكيد</option>
                      <option>قيد الشحن</option>
                      <option>تم التسليم</option>
                      <option>ملغي</option>
                    </select>
                  </td>
                  <td className="p-2 border">
                    {new Date(order.createdAt).toLocaleDateString("ar-EG")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  لا توجد طلبات حالياً
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
