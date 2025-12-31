import { useMemo, useState } from "react";
import AuthorCard from "../components/AuthorCard";

// Mock Data (replace with API later)
const AUTHORS = [
  {
    id: 1,
    name: "نجيب محفوظ",
    category: "رواية",
    booksCount: 25,
    bio: "أديب وروائي مصري، حاصل على جائزة نوبل في الأدب.",
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: 2,
    name: "أحمد خالد توفيق",
    category: "خيال علمي",
    booksCount: 18,
    bio: "كاتب وطبيب مصري، اشتهر بسلاسل الشباب.",
    image: "https://i.pravatar.cc/300?img=32",
  },
  {
    id: 3,
    name: "رضوى عاشور",
    category: "أدب عربي",
    booksCount: 12,
    bio: "كاتبة وأكاديمية مصرية بارزة.",
    image: "https://i.pravatar.cc/300?img=47",
  },
];

export default function AuthorsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const cats = AUTHORS.map((a) => a.category);
    return ["all", ...new Set(cats)];
  }, []);

  const filteredAuthors = useMemo(() => {
    return AUTHORS.filter((author) => {
      const matchName = author.name.includes(search);
      const matchCategory =
        category === "all" || author.category === category;
      return matchName && matchCategory;
    });
  }, [search, category]);

  return (
    <section dir="rtl" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">
            المؤلفون
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            تعرّف على نخبة من الكتّاب والمؤلفين في مختلف المجالات
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            placeholder="ابحث باسم المؤلف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none sm:max-w-sm"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:border-[#0F172A] focus:outline-none sm:max-w-xs"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "كل التصنيفات" : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="grid items-stretch grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {filteredAuthors.length > 0 ? (
            filteredAuthors.map((author) => (
              <AuthorCard key={author.id} author={author} />
            ))
          ) : (
            <p className="col-span-full text-center text-slate-500">
              لا يوجد مؤلفون مطابقون للبحث
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
