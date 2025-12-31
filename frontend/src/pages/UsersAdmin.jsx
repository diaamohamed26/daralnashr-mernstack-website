import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");

  const token = localStorage.getItem("token");
  const API = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await axios.get(`${API}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError("❌ غير مصرح لك بالوصول");
      } else if (err.response?.status === 401) {
        setError("❌ يجب تسجيل الدخول أولاً");
      } else {
        setError("❌ فشل تحميل المستخدمين");
      }
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const updateRole = async (id, role) => {
    try {
      setActionLoading(id);
      await axios.put(
        `${API}/admin/users/${id}/role`,
        { role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
    } catch {
      alert("❌ فشل تحديث الدور");
    } finally {
      setActionLoading("");
    }
  };

  const toggleStatus = async (id) => {
    try {
      setActionLoading(id);
      await axios.put(
        `${API}/admin/users/${id}/status`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
    } catch {
      alert("❌ فشل تحديث حالة المستخدم");
    } finally {
      setActionLoading("");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;

    try {
      setActionLoading(id);
      await axios.delete(`${API}/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch {
      alert("❌ فشل حذف المستخدم");
    } finally {
      setActionLoading("");
    }
  };

  if (loading)
    return <div className="p-6">⏳ جاري تحميل المستخدمين...</div>;

  if (error)
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="p-6 space-y-6" dir="rtl">
      <h1 className="text-3xl font-bold">إدارة المستخدمين</h1>

      {/* Summary Card */}
      <div className="bg-white p-5 rounded shadow">
        <p className="text-gray-500">إجمالي المستخدمين</p>
        <p className="text-3xl font-bold text-indigo-600">
          {users.length}
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 البحث بالاسم أو البريد الإلكتروني"
        className="border p-3 w-full rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Users Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">الاسم</th>
              <th className="p-3 border">البريد الإلكتروني</th>
              <th className="p-3 border">الدور</th>
              <th className="p-3 border">الحالة</th>
              <th className="p-3 border">إجراءات</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length ? (
              filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="text-center hover:bg-gray-50"
                >
                  <td className="p-2 border">{user.name}</td>
                  <td className="p-2 border">{user.email}</td>

                  <td className="p-2 border">
                    <select
                      className="border rounded px-2 py-1"
                      value={user.role}
                      disabled={actionLoading === user._id}
                      onChange={(e) =>
                        updateRole(user._id, e.target.value)
                      }
                    >
                      <option value="user">مستخدم</option>
                      <option value="admin">مدير</option>
                    </select>
                  </td>

                  <td className="p-2 border">
                    <button
                      disabled={actionLoading === user._id}
                      onClick={() => toggleStatus(user._id)}
                      className={`px-3 py-1 rounded text-white ${
                        user.isActive
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {user.isActive ? "نشط" : "محظور"}
                    </button>
                  </td>

                  <td className="p-2 border">
                    <button
                      disabled={actionLoading === user._id}
                      onClick={() => deleteUser(user._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-6 text-center text-gray-500"
                >
                  لا يوجد مستخدمون
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
