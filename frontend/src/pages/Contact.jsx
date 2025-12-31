import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import axios from "axios";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("من فضلك املأ جميع الحقول");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const { data } = await axios.post("http://localhost:5001/api/contact", formData);

      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "حدث خطأ أثناء الإرسال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section dir="rtl" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">تواصل معنا</h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            يسعدنا تواصلك معنا في أي وقت. اترك رسالتك وسنرد عليك في أقرب وقت ممكن.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-6">
            <InfoItem icon={<Mail />} title="البريد الإلكتروني" value="info@darnashr.com" />
            <InfoItem icon={<Phone />} title="رقم الهاتف" value="+20 115 932 6784" />
            <InfoItem icon={<MapPin />} title="العنوان" value="القاهرة، مصر" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm">
            <Input
              label="الاسم"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="اكتب اسمك"
            />

            <Input
              label="البريد الإلكتروني"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />

            <div className="mb-6">
              <label className="mb-1 block text-sm font-medium text-[#0F172A]">الرسالة</label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="اكتب رسالتك هنا"
                className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            {success && (
              <p className="mb-4 text-sm text-green-600">✅ تم إرسال رسالتك بنجاح</p>
            )}
            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2 font-semibold text-white transition hover:bg-slate-900 disabled:opacity-60"
            >
              {loading ? "جاري الإرسال..." : "إرسال الرسالة"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* Reusable Components */
function InfoItem({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-[#0F172A]">{icon}</div>
      <div>
        <h3 className="font-semibold text-[#0F172A]">{title}</h3>
        <p className="text-slate-600">{value}</p>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-[#0F172A]">{label}</label>
      <input
        {...props}
        className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none"
      />
    </div>
  );
}
