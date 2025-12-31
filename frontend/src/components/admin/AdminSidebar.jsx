import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ShoppingCart,
  BarChart2,
} from "lucide-react";

export default function AdminSidebar() {
  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
      isActive
        ? "bg-white text-black font-semibold shadow"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <aside
      className="w-64 min-h-screen bg-black text-white p-6"
      dir="rtl"
    >
      <h2 className="text-2xl font-bold mb-8 text-center">
        لوحة التحكم
      </h2>

      <nav className="flex flex-col gap-2">
        <NavLink to="/admin" end className={linkClasses}>
          <LayoutDashboard size={18} />
          <span>الرئيسية</span>
        </NavLink>

        <NavLink to="/admin/orders" className={linkClasses}>
          <ShoppingCart size={18} />
          <span>الطلبات</span>
        </NavLink>

        <NavLink to="/admin/books" className={linkClasses}>
          <BookOpen size={18} />
          <span>الكتب</span>
        </NavLink>

        <NavLink to="/admin/users" className={linkClasses}>
          <Users size={18} />
          <span>المستخدمون</span>
        </NavLink>

        <NavLink to="/admin/revenue" className={linkClasses}>
          <BarChart2 size={18} />
          <span>الإيرادات</span>
        </NavLink>
      </nav>
    </aside>
  );
}
