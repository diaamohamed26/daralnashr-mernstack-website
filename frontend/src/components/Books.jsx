import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";

const API_URL = "http://localhost:5001/api";

export default function BooksSection() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= Fetch Books =================
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/books`);
        if (!res.ok) throw new Error("فشل تحميل الكتب");
        const data = await res.json();

        // Sort by newest first (assuming _id timestamp order)
        const sortedBooks = data.reverse();

        // Take latest 8 books
        setBooks(sortedBooks.slice(0, 4));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <h2 className="mb-12 text-3xl font-bold text-[#0F172A] text-center">
          أحدث الكتب
        </h2>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500">جاري تحميل الكتب...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500 font-medium">{error}</p>
        )}

        {/* Books Grid */}
        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && books.length === 0 && (
          <p className="text-center text-gray-500">
            لا توجد كتب متاحة حالياً.
          </p>
        )}
      </div>
    </section>
  );
}
