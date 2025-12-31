import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

const API_URL = "http://localhost:5001/api";

export default function BookDetails() {
  const { id } = useParams();
  const { cartItems, addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");

  // ================= Fetch Book =================
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        if (!res.ok) throw new Error("فشل تحميل بيانات الكتاب");
        const data = await res.json();
        setBook(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchBook();
  }, [id]);

  if (error)
    return (
      <p className="text-center mt-20 text-red-500">{error}</p>
    );

  if (!book)
    return (
      <p className="text-center mt-20 text-gray-500">جاري التحميل...</p>
    );

  const coverUrl = book.cover
    ? book.cover.startsWith("http")
      ? book.cover
      : `http://localhost:5001${book.cover}`
    : "/fallback-book.png";

  // ✅ Check if book is already in cart
  const inCart = cartItems.some((item) => item._id === book._id);

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-8">
        {/* Book Cover */}
        <div className="flex items-center justify-center">
          <img
            src={coverUrl}
            alt={book.title || "Book cover"}
            className="h-96 w-full object-cover rounded-xl border"
            onError={(e) => {
              e.target.src = "/fallback-book.png";
            }}
          />
        </div>

        {/* Book Info */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-[#0F172A]">
              {book.title || "بدون عنوان"}
            </h1>
            <p className="text-gray-600 mb-2">
              {book.author || "مؤلف غير معروف"}
            </p>
            {book.price !== undefined && (
              <p className="text-indigo-600 text-2xl font-bold mb-4">
                {book.price} جنيه
              </p>
            )}
            <p className="text-gray-700 mb-6">{book.description || "لا يوجد وصف متاح للكتاب"}</p>
          </div>

          <button
            onClick={() => addToCart(book)}
            disabled={inCart}
            className={`w-full md:w-auto px-6 py-3 rounded-xl font-semibold text-white transition
              ${inCart ? "bg-gray-400 cursor-not-allowed" : "bg-[#0F172A] hover:bg-slate-900"}`}
          >
            {inCart ? "مضاف إلى السلة" : "أضف إلى السلة"}
          </button>
        </div>
      </div>
    </section>
  );
}
