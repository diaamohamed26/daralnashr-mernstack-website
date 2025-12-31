import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function BookCard({ book, admin = false, deleting = false, onDelete }) {
  const { addToCart, isInCart } = useCart();

  const coverUrl = book.cover
    ? book.cover.startsWith("http")
      ? book.cover
      : `http://localhost:5001${book.cover}`
    : "/fallback-book.png";

  const inCart = isInCart(book._id);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Book Cover */}
      <Link to={`/books/${book._id}`}>
        <img
          src={coverUrl}
          alt={book.title || "Book cover"}
          className="h-64 w-full object-cover"
          onError={(e) => {
            e.target.src = "/fallback-book.png";
          }}
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {book.title || "بدون عنوان"}
        </h3>

        {/* Author */}
        <p className="text-sm text-gray-500 mb-2">
          {book.author?.name || book.author || "مؤلف غير معروف"}
        </p>

        {/* Category & Status */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm bg-gray-100 px-2 py-1 rounded">{book.category}</span>
          <span
            className={`text-xs px-2 py-1 rounded ${
              book.status === "published"
                ? "bg-green-100 text-green-800"
                : book.status === "pending"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {book.status}
          </span>
        </div>

        {/* Price */}
        {book.price !== undefined && (
          <p className="text-indigo-600 font-bold mb-4">{book.price} جنيه</p>
        )}

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2">
          {/* User: Add to Cart + Details */}
          {!admin && (
            <div className="flex gap-2">
              <Link
                to={`/books/${book._id}`}
                className="flex-1 text-center rounded-lg bg-[#0F172A] px-3 py-2 text-white text-sm font-medium hover:bg-gray-800 transition"
              >
                التفاصيل
              </Link>

              <button
                disabled={inCart}
                onClick={() => addToCart(book)}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition
                  ${
                    inCart
                      ? "bg-gray-400 cursor-not-allowed text-white"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
              >
                {inCart ? "✔ مضاف للسلة" : "أضف للسلة"}
              </button>
            </div>
          )}

          {/* Admin: Delete + Read/Download */}
          {admin && (
            <>
              {book.file && (
                <a
                  href={book.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium"
                >
                  Read / Download
                </a>
              )}
              <button
                onClick={() => onDelete(book._id)}
                disabled={deleting}
                className={`w-full mt-2 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded text-sm font-medium ${
                  deleting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
