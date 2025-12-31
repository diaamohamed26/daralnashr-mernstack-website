import { BookOpen, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#0F172A]">
            من نحن
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            نحن دار نشر تهدف إلى دعم الثقافة العربية، ونشر المعرفة، وإيصال أفضل
            الأعمال الأدبية والعلمية إلى القرّاء في كل مكان.
          </p>
        </div>

        {/* Image + Text */}
        <div className="mb-20 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            alt="دار النشر"
            className="rounded-2xl shadow"
          />
          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0F172A]">
              رسالتنا
            </h2>
            <p className="leading-relaxed text-slate-600">
              نسعى إلى تمكين الكتّاب والمؤلفين من نشر أعمالهم باحترافية، وتقديم
              محتوى عالي الجودة يثري القارئ العربي ويواكب التطور الثقافي والفكري.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-6 text-center shadow-sm">
            <BookOpen className="mx-auto mb-4 h-10 w-10 text-[#0F172A]" />
            <h3 className="mb-2 text-xl font-semibold text-[#0F172A]">
              الجودة
            </h3>
            <p className="text-slate-600">
              نحرص على تقديم كتب عالية الجودة من حيث المحتوى والإخراج.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-6 text-center shadow-sm">
            <Users className="mx-auto mb-4 h-10 w-10 text-[#0F172A]" />
            <h3 className="mb-2 text-xl font-semibold text-[#0F172A]">
              المجتمع
            </h3>
            <p className="text-slate-600">
              نبني مجتمعًا يربط بين الكتّاب والقرّاء في مساحة واحدة.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-6 text-center shadow-sm">
            <Target className="mx-auto mb-4 h-10 w-10 text-[#0F172A]" />
            <h3 className="mb-2 text-xl font-semibold text-[#0F172A]">
              رؤيتنا
            </h3>
            <p className="text-slate-600">
              أن نكون من أبرز دور النشر العربية في العصر الرقمي.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
