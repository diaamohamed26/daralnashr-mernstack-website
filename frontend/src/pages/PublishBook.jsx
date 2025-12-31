import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5001/api";

export default function PublishBookPage() {
  const { user } = useAuth();
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [coverFile, setCoverFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlePublish = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title || !description || !price || !coverFile) {
      setError("جميع الحقول مطلوبة!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("cover", coverFile);

      const res = await fetch(`${API_URL}/books`, {
        method: "POST",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "حدث خطأ أثناء النشر");
      }

      setSuccess("✅ تم نشر الكتاب بنجاح!");
      setTitle("");
      setDescription("");
      setPrice("");
      setCoverFile(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) {
    return (
      <p className="mt-20 text-center text-red-500">
        يجب تسجيل الدخول لنشر كتاب
      </p>
    );
  }

  return (
    <section dir="rtl" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">
            نشر كتاب جديد
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            شارك كتابك مع القرّاء وقم بنشره بسهولة عبر المنصة
          </p>
        </div>

        <div className="mx-auto max-w-xl">
          {/* Form Card */}
          <form
            onSubmit={handlePublish}
            className="rounded-2xl bg-white p-6 shadow-sm"
          >
            {error && (
              <p className="mb-4 text-sm text-red-500">{error}</p>
            )}
            {success && (
              <p className="mb-4 text-sm text-green-600">{success}</p>
            )}

            {/* Title */}
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                عنوان الكتاب
              </label>
              <input
                type="text"
                placeholder="اكتب عنوان الكتاب"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                وصف الكتاب
              </label>
              <textarea
                rows="4"
                placeholder="اكتب وصفًا مختصرًا للكتاب"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Price */}
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                السعر
              </label>
              <input
                type="number"
                placeholder="سعر الكتاب"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Cover */}
            <div className="mb-6">
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                صورة الغلاف
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setCoverFile(e.target.files[0])}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2 font-semibold text-white transition hover:bg-slate-900"
            >
              نشر الكتاب
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
