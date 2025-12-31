import { Link } from "react-router-dom";
import { BookOpen, Facebook, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-200 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white">
              <BookOpen className="h-6 w-6" />
              دار النشر
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              دار نشر متخصصة في طباعة ونشر وتوزيع الكتب بمختلف أنواعها،
              مع دعم كامل للمؤلفين.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">الرئيسية</Link></li>
              <li><Link to="/books" className="hover:text-white">الكتب</Link></li>
              <li><Link to="/authors" className="hover:text-white">المؤلفون</Link></li>
              <li><Link to="/publish" className="hover:text-white">انشر كتابك</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-semibold text-white">الدعم</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">من نحن</Link></li>
              <li><Link to="/contact" className="hover:text-white">تواصل معنا</Link></li>
              <li><Link to="/privacy" className="hover:text-white">سياسة الخصوصية</Link></li>
              <li><Link to="/faq" className="hover:text-white">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-white">تواصل معنا</h3>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="h-4 w-4" />
              info@daralnashr.com
            </div>

            <div className="mt-4 flex gap-4">
              <a href="#" className="hover:text-white"><Facebook /></a>
              <a href="#" className="hover:text-white"><Twitter /></a>
              <a href="#" className="hover:text-white"><Instagram /></a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} دار النشر – جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}
