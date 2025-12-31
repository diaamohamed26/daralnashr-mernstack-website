import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatarFile, setAvatarFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (avatarFile) formData.append("avatar", avatarFile);

    const res = await updateProfile(formData);
    if (res.success) {
      setMessage("✅ تم تحديث الملف الشخصي بنجاح");
    } else {
      setError(res.error || "حدث خطأ أثناء التحديث");
    }
  };

  return (
    <section dir="rtl" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">
            ملفي الشخصي
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            يمكنك تحديث بياناتك الشخصية وصورة الحساب من هنا
          </p>
        </div>

        {/* Profile Card */}
        <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm">
          <form onSubmit={handleUpdate} className="space-y-4">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-3">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-24 w-24 rounded-full border object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-200 text-2xl font-bold text-[#0F172A]">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files[0])}
                className="text-sm"
              />
            </div>

            {/* Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                الاسم
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Messages */}
            {message && (
              <p className="text-center text-sm text-green-600">
                {message}
              </p>
            )}
            {error && (
              <p className="text-center text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2 font-semibold text-white transition hover:bg-slate-900"
            >
              تحديث الملف الشخصي
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
