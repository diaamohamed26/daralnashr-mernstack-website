import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      if (avatar) formData.append("avatar", avatar);

      const res = await axios.post("http://localhost:5001/api/auth/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const token = res.data.token;
      if (!token) throw new Error("No token received");

      localStorage.setItem("token", token); // حفظ التوكن
      await login(email, password); // تحميل بيانات المستخدم بعد التسجيل

      navigate("/publishbook"); // أو حسب role
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "فشل التسجيل");
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
        <h2 className="mb-6 text-2xl font-bold text-[#0F172A] text-center">تسجيل مستخدم جديد</h2>

        {error && <p className="mb-4 text-red-500">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="الاسم"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
          />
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
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setAvatar(e.target.files[0])}
            className="w-full"
          />
          <button className="w-full rounded-xl bg-[#0F172A] px-4 py-2 font-semibold text-white transition hover:bg-slate-900">
            تسجيل
          </button>
        </form>
      </div>
    </section>
  );
}
