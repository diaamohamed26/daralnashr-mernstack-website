import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[80vh]  items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1600&q=80)",
      }}
    >
      {/* Envy Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/70 to-[#0F172A]/50 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 items-center justify-center mx-auto max-w-3xl px-6 text-center text-white">
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
          دار نشر تُلهم القارئ
        </h1>
        <p className="mb-8 text-lg text-white/90">
          اكتشف أفضل الكتب العربية والعالمية، وانشر كتابك معنا بخطوات بسيطة واحترافية.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/books"
            className="rounded-xl bg-white px-6 py-3 font-semibold text-[#0F172A] transition hover:bg-gray-100"
          >
            تصفح الكتب
          </Link>
          <Link
            to="/publishbook"
            className="rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#0F172A]"
          >
            انشر كتابك
          </Link>
        </div>
      </div>
    </section>
  );
}