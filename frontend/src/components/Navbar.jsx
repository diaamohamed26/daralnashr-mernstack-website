import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Search, ShoppingCart, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
    setOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `transition ${isActive ? "text-[#0F172A] font-bold" : "text-gray-700 hover:text-[#0F172A]"}`;

  const menuLinks = [
    { to: "/", label: "الرئيسية" },
    { to: "/books", label: "الكتب" },
    { to: "/authors", label: "المؤلفون" },
    { to: "/publishbook", label: "انشر كتابك" },
    { to: "/about", label: "من نحن" },
    { to: "/contact", label: "تواصل معنا" },
  ];

  const avatarUrl = user?.avatar || null;

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="mx-auto max-w-7xl px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-[#0F172A]">
          <BookOpen className="h-6 w-6" /> دار النشر
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {menuLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          {user?.role === "admin" && (
            <NavLink to="/admin/dashboard" className={linkClass}>
              لوحة التحكم
            </NavLink>
          )}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <Search className="h-5 w-5 text-gray-700 hover:text-[#0F172A]" />

          <Link to="/cart" className="relative">
            <ShoppingCart className="h-5 w-5 text-gray-700 hover:text-[#0F172A]" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </Link>

          {/* User / Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/profile" className="flex items-center gap-2">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={user.name || "User"}
                    className="h-8 w-8 rounded-full object-cover border"
                    onError={(e) => (e.target.src = "/fallback-avatar.png")}
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {user.name || "User"}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg border px-3 py-1 text-sm text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition"
              >
                تسجيل الخروج
              </button>
            </div>
          ) : (
            <div className="hidden md:flex gap-2">
              <Link
                to="/login"
                className="rounded-lg border px-3 py-1 text-sm text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition"
              >
                تسجيل دخول
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#0F172A] px-3 py-1 text-sm text-white hover:bg-slate-900 transition"
              >
                إنشاء حساب
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#0F172A]" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col gap-4 p-4 text-gray-700">
            {menuLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
            {user?.role === "admin" && (
              <NavLink
                to="/admin/dashboard"
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                لوحة التحكم
              </NavLink>
            )}
            {user ? (
              <>
                <NavLink to="/profile" onClick={() => setOpen(false)}>
                  الملف الشخصي
                </NavLink>
                <button onClick={handleLogout} className="text-red-500 text-left">
                  تسجيل الخروج
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)}>
                  تسجيل دخول
                </NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)}>
                  إنشاء حساب
                </NavLink>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
