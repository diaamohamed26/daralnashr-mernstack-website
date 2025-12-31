import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

const API_URL = "http://localhost:5001/api";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/books`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "فشل تحميل الكتب");
      }

      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <section dir="rtl" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">
            مكتبتنا
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            استكشف مجموعة متنوعة من الكتب في مختلف المجالات
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-slate-500">
            جاري تحميل الكتب...
          </p>
        )}

        {/* Error */}
        {error && !loading && (
          <p className="mb-6 text-center font-medium text-red-500">
            {error}
          </p>
        )}

        {/* Empty */}
        {!loading && !error && books.length === 0 && (
          <p className="text-center text-slate-500">
            لا توجد كتب متاحة حالياً.
          </p>
        )}

        {/* Books Grid */}
        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
