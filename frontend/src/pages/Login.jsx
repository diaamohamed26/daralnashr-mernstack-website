import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await login(email, password);

    if (res.success) {
      // Fetch user from localStorage after login
      const currentUser = JSON.parse(localStorage.getItem("user"));
      if (currentUser) {
        navigate(currentUser.role === "admin" ? "/admin" : "/");
      } else {
        navigate("/"); // fallback
      }
    } else {
      setError(res.error || "البريد أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
        <h2 className="mb-6 text-2xl font-bold text-[#0F172A] text-center">
          تسجيل الدخول
        </h2>

        {error && <p className="mb-4 text-red-500">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
          />
          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
          />
          <button className="w-full rounded-xl bg-[#0F172A] px-4 py-2 font-semibold text-white transition hover:bg-slate-900">
            تسجيل الدخول
          </button>
        </form>
      </div>
    </section>
  );
}
