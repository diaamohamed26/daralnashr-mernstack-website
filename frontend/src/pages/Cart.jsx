import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-2xl text-gray-500 mb-4">🛒 السلة فارغة</p>
          <Link
            to="/books"
            className="text-indigo-600 hover:underline"
          >
            تصفح الكتب
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-3xl font-bold mb-8 text-center">
          سلة المشتريات
        </h1>

        {/* Cart Items */}
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b pb-4"
            >
              {/* Book Info */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={
                    item.cover?.startsWith("http")
                      ? item.cover
                      : `http://localhost:5001${item.cover}`
                  }
                  alt={item.title}
                  className="w-20 h-28 object-cover rounded-lg border"
                />
                <div>
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    سعر الوحدة: {item.price} جنيه
                  </p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <span className="font-medium">
                  الكمية: {item.quantity}
                </span>
              </div>

              {/* Price + Remove */}
              <div className="text-center sm:text-right">
                <p className="font-bold text-indigo-600">
                  {item.price * item.quantity} جنيه
                </p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="mt-2 text-sm text-red-500 hover:underline"
                >
                  إزالة
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-2xl font-bold">
            الإجمالي:{" "}
            <span className="text-indigo-600">
              {totalPrice} جنيه
            </span>
          </p>

          <div className="flex gap-3">
            <button
              onClick={clearCart}
              className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 transition"
            >
              إفراغ السلة
            </button>

            {/* ✅ Checkout Button */}
            <Link
              to="/checkout"
              className="rounded-lg bg-[#0F172A] px-5 py-2 text-white hover:bg-gray-900 transition"
            >
              إتمام الشراء
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
