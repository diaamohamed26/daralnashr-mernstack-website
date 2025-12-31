import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5001/api";

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!name || !email || !address || !phone) {
      setError("جميع الحقول مطلوبة!");
      return;
    }

    if (cartItems.length === 0) {
      setError("السلة فارغة!");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user?._id,
          name,
          email,
          phone,
          address,
          items: cartItems,
          total: totalPrice,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "فشل إجراء الطلب");
      }

      setSuccess("✅ تم إنشاء الطلب بنجاح!");
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#0F172A]">
          إتمام عملية الشراء
        </h1>

        {error && <p className="mb-4 text-red-500 text-center">{error}</p>}
        {success && <p className="mb-4 text-green-600 text-center">{success}</p>}

        <form onSubmit={handleCheckout} className="space-y-4">
          <input
            type="text"
            placeholder="الاسم الكامل"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:border-[#0F172A]"
          />
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:border-[#0F172A]"
          />
          <input
            type="text"
            placeholder="رقم الهاتف"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:border-[#0F172A]"
          />
          <textarea
            placeholder="العنوان"
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:border-[#0F172A]"
          />

          <div className="flex justify-between items-center mt-4">
            <span className="text-xl font-bold">الإجمالي: {totalPrice} جنيه</span>
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-2 rounded-xl font-semibold text-white transition
                ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0F172A] hover:bg-slate-900"}`}
            >
              {loading ? "جاري المعالجة..." : "إتمام الشراء"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
