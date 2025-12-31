import { useParams } from "react-router-dom";
import BookCard from "../components/BookCard";

// Mock Data (replace with API)
const AUTHORS = [
  {
    id: "1",
    name: "نجيب محفوظ",
    image: "https://i.pravatar.cc/300?img=12",
    category: "رواية",
    bio: "نجيب محفوظ أديب وروائي مصري، يُعد من أبرز الأدباء العرب، وحاصل على جائزة نوبل في الأدب عام 1988. قدّم أعمالًا خالدة أثّرت في الأدب العربي والعالمي.",
    books: [
      { id: 1, title: "الثلاثية", author: "نجيب محفوظ", cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c" },
      { id: 2, title: "أولاد حارتنا", author: "نجيب محفوظ", cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" },
    ],
  },
];

export default function AuthorDetailsPage() {
  const { id } = useParams();
  const author = AUTHORS.find((a) => a.id === id);

  if (!author) {
    return (
      <div className="py-20 text-center text-slate-500">المؤلف غير موجود</div>
    );
  }

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <img
            src={author.image}
            alt={author.name}
            className="mb-4 h-32 w-32 rounded-full object-cover shadow"
          />
          <h1 className="mb-2 text-3xl font-bold text-[#0F172A]">
            {author.name}
          </h1>
          <span className="mb-4 rounded-full bg-[#0F172A]/10 px-4 py-1 text-sm text-[#0F172A]">
            {author.category}
          </span>
          <p className="max-w-2xl text-slate-600 leading-relaxed">
            {author.bio}
          </p>
        </div>

        {/* Books */}
        <div>
          <h2 className="mb-6 text-2xl font-bold text-[#0F172A] text-center">
            كتب المؤلف
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {author.books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
