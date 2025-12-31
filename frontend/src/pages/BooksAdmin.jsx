import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  // Fetch all books
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await axios.get(`${API_URL}/api/admin/books`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching books:", err);
      if (err.response?.status === 403) {
        setError("❌ غير مصرح لك بالوصول");
      } else if (err.response?.status === 401) {
        setError("❌ يجب تسجيل الدخول أولاً");
      } else {
        setError("❌ فشل تحميل الكتب");
      }
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete a book
  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا الكتاب؟")) return;

    try {
      setDeletingId(id);
      await axios.delete(`${API_URL}/api/admin/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (err) {
      console.error("Error deleting book:", err);
      alert("❌ فشل حذف الكتاب");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading)
    return <div className="p-6">⏳ جاري تحميل الكتب...</div>;

  if (error)
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="p-6 space-y-6" dir="rtl">
      <h1 className="text-3xl font-bold">إدارة الكتب</h1>

      {/* Books Count Card */}
      <div className="bg-white p-5 rounded shadow">
        <p className="text-gray-500">إجمالي الكتب</p>
        <p className="text-3xl font-bold text-indigo-600">
          {books.length}
        </p>
      </div>

      {/* Books Grid */}
      {books.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-center text-gray-500">
          لا توجد كتب حالياً
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              admin
              deleting={deletingId === book._id}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
