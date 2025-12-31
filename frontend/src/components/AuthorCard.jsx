export default function AuthorCard({ author }) {
  return (
    <div className="group relative flex h-full min-h-[360px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Border Ring */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[#0F172A]/10 group-hover:ring-[#0F172A]/30" />

      {/* Top */}
      <div className="flex w-full flex-col items-center">
        {/* Avatar (fixed size) */}
        <div className="mb-4 h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white shadow">
          <img
            src={author.image}
            alt={author.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* Name (1 line) */}
        <h3 className="mb-1 line-clamp-1 text-center text-lg font-bold text-[#0F172A]">
          {author.name}
        </h3>

        {/* Meta pills (fixed height) */}
        <div className="mb-4 flex min-h-[28px] items-center gap-2">
          {author.category && (
            <span className="rounded-full bg-[#0F172A]/10 px-3 py-1 text-xs font-medium text-[#0F172A]">
              {author.category}
            </span>
          )}
          {typeof author.booksCount === "number" && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
              {author.booksCount} كتاب
            </span>
          )}
        </div>

        {/* Bio (2 lines max, fixed block) */}
        <p className="mb-5 min-h-[40px] line-clamp-2 text-center text-sm text-slate-600">
          {author.bio || "—"}
        </p>
      </div>

      {/* CTA (always bottom) */}
      <a
        href={`/authors/${author.id}`}
        className="mt-2 w-full rounded-xl bg-[#0F172A] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-slate-900"
      >
        عرض الكتب
      </a>
    </div>
  );
}
